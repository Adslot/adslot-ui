import _ from 'lodash';
import React from 'react';
import moment from 'moment';
import { render, screen, user } from 'testing';
import DatePicker from '.';

it('should render with defaults', () => {
  render(<DatePicker className="test" dts="test" onChange={jest.fn()} />);

  expect(screen.getByTestId('date-picker-wrapper')).toHaveClass('aui--date-picker');
  expect(screen.getByTestId('date-picker-wrapper')).toHaveAttribute('data-test-selector', 'test');
  expect(screen.getByTestId('date-picker-wrapper')).not.toBeEmptyDOMElement();
});

it('should handle input change', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} dts="test" disableInlineEditing={false} />
  );

  const datePickerInput = screen.getByClass('test');

  await user.click(datePickerInput);
  await user.keyboard('11 Oct 2021');
  expect(datePickerInput).toHaveValue('11 Oct 2021');
});

it('should prevent inline editing when `disableInlineEditing`', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      selected={moment('11 Oct 2020', 'DD MMM YYYY')}
      dts="test"
      disableInlineEditing
    />
  );

  const datePickerInput = screen.getByClass('test');
  await user.click(datePickerInput);
  await user.keyboard('11 Oct 2021');

  expect(datePickerInput).toHaveValue('11 Oct 2020');
});

it('should pass the prevented change event to onChangeRaw when `disableInlineEditing`', async () => {
  const onChange = jest.fn();
  const onChangeRaw = jest.fn((event) => event.isDefaultPrevented());
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      onChangeRaw={onChangeRaw}
      selected={moment('2020-10-11')}
      disableInlineEditing
    />
  );

  const datePickerInput = screen.getByClass('test');
  await user.click(datePickerInput);
  await user.keyboard('1');

  expect(onChangeRaw).toHaveBeenCalledTimes(1);
  expect(onChangeRaw).toHaveBeenCalledWith(expect.objectContaining({ type: 'change', target: datePickerInput }));
  expect(onChangeRaw).toHaveReturnedWith(true);
  expect(datePickerInput).toHaveValue('11 Oct 2020');
  expect(onChange).not.toHaveBeenCalled();
});

it('should pass the selected date to onChangeRaw when a day is clicked with `disableInlineEditing`', async () => {
  const onChange = jest.fn();
  const onChangeRaw = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      onChangeRaw={onChangeRaw}
      openToDate={new Date(2026, 11, 1)}
      disableInlineEditing
    />
  );

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByClass('react-datepicker__day--015'));

  expect(onChangeRaw).toHaveBeenCalledWith(expect.objectContaining({ type: 'click' }), {
    date: new Date(2026, 11, 15),
    formattedDate: '15 Dec 2026',
  });
  expect(onChange.mock.lastCall[0].format('YYYY-MM-DD')).toBe('2026-12-15');
});

it('should pass the change event to onChangeRaw without preventing it', async () => {
  const onChange = jest.fn();
  const onChangeRaw = jest.fn((event) => event.isDefaultPrevented());
  render(<DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} onChangeRaw={onChangeRaw} />);

  const datePickerInput = screen.getByClass('test');
  await user.click(datePickerInput);
  await user.keyboard('11 Oct 2021');

  expect(onChangeRaw).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'change', target: datePickerInput }));
  expect(onChangeRaw).not.toHaveReturnedWith(true);
  expect(datePickerInput).toHaveValue('11 Oct 2021');
  expect(onChange.mock.lastCall[0].format('YYYY-MM-DD')).toBe('2021-10-11');
});

it('should change the month from the month dropdown with `disableInlineEditing` and `adjustDateOnChange`', async () => {
  const onChange = jest.fn();
  const onChangeRaw = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      onChangeRaw={onChangeRaw}
      selected={moment('2020-10-11')}
      showMonthDropdown
      dropdownMode="select"
      adjustDateOnChange
      disableInlineEditing
    />
  );

  await user.click(screen.getByClass('test'));
  await user.selectOptions(screen.getByClass('react-datepicker__month-select'), 'December');

  const [newDate, event] = onChange.mock.lastCall;
  expect(newDate.format('YYYY-MM-DD')).toBe('2020-12-11');
  expect(event).toBeUndefined();
  expect(onChangeRaw).toHaveBeenCalledWith(undefined, {
    date: new Date(2020, 11, 11),
    formattedDate: '11 Dec 2020',
  });
});

it('should change the year from the year dropdown with `disableInlineEditing` and `adjustDateOnChange`', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      selected={moment('2020-10-11')}
      showYearDropdown
      dropdownMode="select"
      adjustDateOnChange
      disableInlineEditing
    />
  );

  await user.click(screen.getByClass('test'));
  await user.selectOptions(screen.getByClass('react-datepicker__year-select'), '2021');

  const [newDate, event] = onChange.mock.lastCall;
  expect(newDate.format('YYYY-MM-DD')).toBe('2021-10-11');
  expect(event).toBeUndefined();
});

it('should move to the next month with `disableInlineEditing` and `adjustDateOnChange`', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      selected={moment('2020-10-11')}
      adjustDateOnChange
      disableInlineEditing
    />
  );

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByClass('react-datepicker__navigation--next'));

  const [newDate, event] = onChange.mock.lastCall;
  expect(newDate.format('YYYY-MM-DD')).toBe('2020-11-11');
  expect(event).toBeUndefined();
});

it('should support Date object value', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      selected={new Date('2020-10-11')}
      dts="test"
    />
  );
  expect(screen.getByClass('test')).toHaveValue('11 Oct 2020');
});

it('should disable momentjs format', async () => {
  const onChange = jest.fn();
  render(<DatePicker className="test" dateFormat="dd MMM yyyy" onChange={onChange} dts="test" disableMomentFormat />);

  const datePickerInput = screen.getByClass('test');
  await user.click(datePickerInput);
  await user.keyboard('12 Oct 2020');
  expect(datePickerInput).toHaveValue('12 Oct 2020');
});

it('should pass a moment to onChange when a date is entered', async () => {
  const onChange = jest.fn();
  render(<DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} />);

  await user.click(screen.getByClass('test'));
  await user.keyboard('11 Oct 2021');

  const newDate = onChange.mock.lastCall[0];
  expect(moment.isMoment(newDate)).toBe(true);
  expect(newDate.isValid()).toBe(true);
  expect(newDate.date()).toBe(11);
  expect(newDate.month()).toBe(9);
  expect(newDate.year()).toBe(2021);
});

it('should pass a Date to onChange when a date is entered and selected is a Date', async () => {
  const onChange = jest.fn();
  render(<DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} selected={new Date(2020, 9, 11)} />);

  const datePickerInput = screen.getByClass('test');
  await user.clear(datePickerInput);
  await user.keyboard('15 Oct 2020');

  const newDate = onChange.mock.lastCall[0];
  expect(newDate).toBeInstanceOf(Date);
  expect(newDate.getDate()).toBe(15);
  expect(newDate.getMonth()).toBe(9);
  expect(newDate.getFullYear()).toBe(2020);
});

it('should pass an array of moments to onChange when a range is entered', async () => {
  const onChange = jest.fn();
  const RangeDatePicker = () => {
    const [range, setRange] = React.useState([null, null]);
    return (
      <DatePicker
        className="test"
        dateFormat="DD MMM YYYY"
        selectsRange
        startDate={range[0]}
        endDate={range[1]}
        onChange={(newRange) => {
          onChange(newRange);
          setRange(newRange);
        }}
      />
    );
  };
  render(<RangeDatePicker />);

  await user.click(screen.getByClass('test'));
  await user.keyboard('15 Dec 2026');

  const partialRange = onChange.mock.lastCall[0];
  expect(partialRange).toHaveLength(2);
  expect(moment.isMoment(partialRange[0])).toBe(true);
  expect(partialRange[0].isValid()).toBe(true);
  expect(partialRange[0].date()).toBe(15);
  expect(partialRange[1]).toBeNull();

  await user.keyboard(' - 20 Dec 2026');

  const fullRange = onChange.mock.lastCall[0];
  expect(fullRange).toHaveLength(2);
  expect(moment.isMoment(fullRange[0])).toBe(true);
  expect(moment.isMoment(fullRange[1])).toBe(true);
  expect(fullRange[0].isValid()).toBe(true);
  expect(fullRange[1].isValid()).toBe(true);
  expect(fullRange[0].date()).toBe(15);
  expect(fullRange[1].date()).toBe(20);
});

it('should pass an array of moments to onChange when multiple dates are selected', async () => {
  const onChange = jest.fn();
  const MultipleDatePicker = () => {
    const [dates, setDates] = React.useState([]);
    return (
      <DatePicker
        className="test"
        dateFormat="DD MMM YYYY"
        selectsMultiple
        selectedDates={dates}
        shouldCloseOnSelect={false}
        openToDate={new Date(2026, 11, 1)}
        onChange={(newDates) => {
          onChange(newDates);
          setDates(newDates);
        }}
      />
    );
  };
  render(<MultipleDatePicker />);

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByClass('react-datepicker__day--015'));
  await user.click(screen.getByClass('react-datepicker__day--020'));

  const selectedDates = onChange.mock.lastCall[0];
  expect(selectedDates).toHaveLength(2);
  expect(_.every(selectedDates, moment.isMoment)).toBe(true);
  expect(_.map(selectedDates, (date) => date.format('YYYY-MM-DD'))).toEqual(['2026-12-15', '2026-12-20']);

  await user.click(screen.getByClass('react-datepicker__day--015'));
  expect(_.map(onChange.mock.lastCall[0], (date) => date.format('YYYY-MM-DD'))).toEqual(['2026-12-20']);
});

it('should pass the click event to onChange when a day is clicked', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} openToDate={new Date(2026, 11, 1)} />
  );

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByClass('react-datepicker__day--015'));

  const [newDate, event] = onChange.mock.lastCall;
  expect(moment.isMoment(newDate)).toBe(true);
  expect(newDate.format('YYYY-MM-DD')).toBe('2026-12-15');
  expect(event).toEqual(expect.objectContaining({ type: 'click' }));
});

it('should pass the change event to onChange when a date is typed', async () => {
  const onChange = jest.fn();
  render(<DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} selected={new Date(2020, 9, 11)} />);

  const datePickerInput = screen.getByClass('test');
  await user.clear(datePickerInput);
  await user.keyboard('15 Oct 2020');

  const [newDate, event] = onChange.mock.lastCall;
  expect(newDate).toBeInstanceOf(Date);
  expect(newDate.getDate()).toBe(15);
  expect(event).toEqual(expect.objectContaining({ type: 'change', target: datePickerInput }));
});

it('should pass the click event to onChange when a range is selected', async () => {
  const onChange = jest.fn();
  const RangeDatePicker = () => {
    const [range, setRange] = React.useState([null, null]);
    return (
      <DatePicker
        className="test"
        dateFormat="DD MMM YYYY"
        selectsRange
        startDate={range[0]}
        endDate={range[1]}
        openToDate={new Date(2026, 11, 1)}
        onChange={(newRange, event) => {
          onChange(newRange, event);
          setRange(newRange);
        }}
      />
    );
  };
  render(<RangeDatePicker />);

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByClass('react-datepicker__day--015'));
  await user.click(screen.getByClass('react-datepicker__day--020'));

  const [newRange, event] = onChange.mock.lastCall;
  expect(_.map(newRange, (date) => date.format('YYYY-MM-DD'))).toEqual(['2026-12-15', '2026-12-20']);
  expect(event).toEqual(expect.objectContaining({ type: 'click' }));
});

it('should pass the keyboard event to onChange when a day is selected with the keyboard', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker className="test" dateFormat="DD MMM YYYY" onChange={onChange} openToDate={new Date(2026, 11, 1)} />
  );

  await user.click(screen.getByClass('test'));
  await user.keyboard('{ArrowDown}{ArrowRight}{Enter}');

  const [newDate, event] = onChange.mock.lastCall;
  expect(newDate.format('YYYY-MM-DD')).toBe('2026-12-02');
  expect(event).toEqual(expect.objectContaining({ type: 'keydown', key: 'Enter' }));
});

it('should pass the click event to onChange when the date is cleared', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY"
      onChange={onChange}
      selected={moment('2026-12-15')}
      isClearable
    />
  );

  await user.click(screen.getByClass('react-datepicker__close-icon'));

  expect(onChange).toHaveBeenLastCalledWith(null, expect.objectContaining({ type: 'click' }));
});

it('should pass no event to onChange when a time is selected', async () => {
  const onChange = jest.fn();
  render(
    <DatePicker
      className="test"
      dateFormat="DD MMM YYYY HH:mm"
      onChange={onChange}
      selected={moment('2026-12-15 10:00')}
      showTimeSelect
      timeFormat="HH:mm"
    />
  );

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByText('11:00'));

  const [newDate, event] = onChange.mock.lastCall;
  expect(newDate.format('YYYY-MM-DD HH:mm')).toBe('2026-12-15 11:00');
  expect(event).toBeUndefined();
});

it('should update a state setter passed as onChange', async () => {
  const StateDatePicker = () => {
    const [date, setDate] = React.useState(null);
    return (
      <DatePicker
        className="test"
        dateFormat="DD MMM YYYY"
        selected={date}
        onChange={setDate}
        openToDate={new Date(2026, 11, 1)}
      />
    );
  };
  render(<StateDatePicker />);

  await user.click(screen.getByClass('test'));
  await user.click(screen.getByClass('react-datepicker__day--015'));

  expect(screen.getByClass('test')).toHaveValue('15 Dec 2026');
});
