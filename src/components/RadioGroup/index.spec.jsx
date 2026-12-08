import React from 'react';
import { render, screen, user } from 'testing';
import Radio from '../Radio';
import RadioGroup from '.';

let props;

beforeEach(() => {
  props = {
    id: 'radio-group-id',
    className: 'radio-group-custom-class',
    name: 'hobbies',
    value: 'badminton',
    onChange: jest.fn(),
    dts: 'radio-group-dts',
  };
});

it('should render with props', () => {
  render(
    <RadioGroup {...props}>
      <Radio label="Swimming" value="swimming" />
      <Radio label="Soccer" value="soccer" />
      <Radio label="Badminton" value="badminton" />
    </RadioGroup>
  );
  expect(screen.getByTestId('radio-group-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('radio-group-wrapper')).toHaveAttribute('id', 'radio-group-id');
  expect(screen.getByTestId('radio-group-wrapper')).toHaveAttribute('data-test-selector', 'radio-group-dts');
  expect(screen.getAllByTestId('radio-wrapper')).toHaveLength(3);

  expect(screen.getAllByTestId('radio-input')[0]).toHaveAttribute('type', 'radio');
  expect(screen.getAllByTestId('radio-input')[0]).toHaveAttribute('name', 'hobbies');
  expect(screen.getAllByTestId('radio-input')[2]).toBeChecked();
});

it('should trigger props.onChange when selection changes', async () => {
  render(
    <RadioGroup {...props}>
      <Radio label="Swimming" value="swimming" />
      <Radio label="Soccer" value="soccer" />
      <Radio label="Badminton" value="badminton" />
    </RadioGroup>
  );

  await user.click(screen.getAllByTestId('radio-input')[0]);
  expect(props.onChange).toHaveBeenCalledTimes(1);
  expect(props.onChange).toHaveBeenCalledWith('swimming');
});

it('should render radio with icons and text', () => {
  render(
    <RadioGroup {...props} variant="box">
      <Radio label="Swimming" value="swimming" icon="Icon" />
      <Radio label="Soccer" value="soccer" text="text description" />
    </RadioGroup>
  );
  expect(screen.getByText('text description')).toBeInTheDocument();
  expect(screen.getByText('Icon')).toBeInTheDocument();
});

it('should display horizontally with the orientation prop', () => {
  render(
    <RadioGroup {...props} orientation="horizontal">
      <Radio label="Swimming" value="swimming" />
      <Radio label="Soccer" value="soccer" />
      <Radio label="Badminton" value="badminton" />
    </RadioGroup>
  );
  expect(screen.getAllByTestId('radio-group-wrapper')[0]).toHaveAttribute('aria-orientation', 'horizontal');
});

it('should trigger `props.onChange` when the radio button is clicked', async () => {
  render(
    <RadioGroup {...props}>
      <Radio label="Swimming" value="swimming" dts="test-1" />
      <Radio label="Soccer" value="soccer" dts="test-2" />
      <Radio label="Badminton" value="badminton" dts="test-3" />
    </RadioGroup>
  );
  await user.click(screen.getAllByTestId('radio-input')[1]);
  expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('should trigger `props.onChange` when the radio button is focussed and arrow key is pressed', async () => {
  render(
    <RadioGroup orientation="horizontal" {...props} value="swimming">
      <Radio label="Swimming" value="swimming" dts="test-1" />
      <Radio label="Soccer" value="soccer" dts="test-2" />
    </RadioGroup>
  );

  await user.tab();
  expect(screen.getByDts('test-1')).toHaveFocus();
  await user.keyboard('[ArrowRight]');
  expect(props.onChange).toHaveBeenCalledTimes(1);
  expect(screen.getByDts('test-2')).toHaveFocus();
  await user.keyboard('[ArrowUp][ArrowDown]');
  expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('should pass the string radio value to `props.onChange` when arrow keys are pressed', async () => {
  render(
    <RadioGroup orientation="horizontal" {...props} value="swimming">
      <Radio label="Swimming" value="swimming" dts="test-1" />
      <Radio label="Soccer" value="soccer" dts="test-2" />
    </RadioGroup>
  );

  await user.tab();
  await user.keyboard('[ArrowRight]');
  expect(props.onChange).toHaveBeenCalledWith('soccer');
});

it('should pass the numeric radio value to `props.onChange` when arrow keys are pressed', async () => {
  render(
    <RadioGroup orientation="horizontal" {...props} value={1}>
      <Radio label="One" value={1} dts="test-1" />
      <Radio label="Two" value={2} dts="test-2" />
    </RadioGroup>
  );

  await user.tab();
  expect(screen.getByDts('test-1')).toHaveFocus();
  await user.keyboard('[ArrowRight]');
  expect(props.onChange).toHaveBeenCalledWith(2);
  expect(screen.getByDts('test-2')).toHaveFocus();
});

it("should pass the focused Radio's own value when two values share a string form", async () => {
  const view = render(
    <RadioGroup orientation="horizontal" {...props} value={2}>
      <Radio key="number-one" label="Number one" value={1} dts="test-1" />
      <Radio key="text-one" label="Text one" value="1" dts="test-2" />
      <Radio key="two" label="Two" value={2} dts="test-3" />
    </RadioGroup>
  );

  await user.tab();
  expect(screen.getByDts('test-3')).toHaveFocus();
  await user.keyboard('[ArrowRight]');
  expect(screen.getByDts('test-1')).toHaveFocus();
  expect(props.onChange).toHaveBeenLastCalledWith(1);
  await user.keyboard('[ArrowRight]');
  expect(props.onChange).toHaveBeenLastCalledWith('1');

  view.rerender(
    <RadioGroup orientation="horizontal" {...props} value={2}>
      <Radio key="number-one" label="Number one" value={1} dts="test-1" />
      <Radio key="two" label="Two" value={2} dts="test-3" />
    </RadioGroup>
  );
  await user.tab();
  expect(screen.getByDts('test-3')).toHaveFocus();
  await user.keyboard('[ArrowRight]');
  expect(screen.getByDts('test-1')).toHaveFocus();
  expect(props.onChange).toHaveBeenLastCalledWith(1);
});

it('should fall back to the dataset value when arrow keys focus a child that is not a Radio', async () => {
  render(
    <RadioGroup orientation="horizontal" {...props} value="swimming">
      <Radio label="Swimming" value="swimming" dts="test-1" />
      <div className="aui--radio" role="radio" aria-checked="false" data-aui-value="custom" tabIndex={-1} />
    </RadioGroup>
  );

  await user.tab();
  await user.keyboard('[ArrowRight]');
  expect(props.onChange).toHaveBeenCalledWith('custom');
});

it('should fall back to the dataset value when the Radio for it has unmounted', async () => {
  const view = render(
    <RadioGroup orientation="horizontal" {...props} value={1}>
      <Radio label="One" value={1} dts="test-1" />
      <Radio label="Two" value={2} dts="test-2" />
    </RadioGroup>
  );

  view.rerender(
    <RadioGroup orientation="horizontal" {...props} value={1}>
      <Radio label="One" value={1} dts="test-1" />
      <div className="aui--radio" role="radio" aria-checked="false" data-aui-value="2" tabIndex={-1} />
    </RadioGroup>
  );

  await user.tab();
  await user.keyboard('[ArrowRight]');
  expect(props.onChange).toHaveBeenCalledWith('2');
});

it('should keep the group tabbable when the checked radio is disabled', async () => {
  render(
    <RadioGroup {...props} value="b">
      <Radio label="A" value="a" dts="test-a" />
      <Radio disabled label="B" value="b" dts="test-b" />
      <Radio label="C" value="c" dts="test-c" />
    </RadioGroup>
  );

  expect(screen.getByDts('test-a')).toHaveAttribute('tabindex', '-1');
  expect(screen.getByDts('test-b')).toHaveAttribute('tabindex', '0');
  expect(screen.getByDts('test-c')).toHaveAttribute('tabindex', '-1');

  screen.getByDts('test-b').focus();
  await user.keyboard('[Space]');
  expect(props.onChange).not.toHaveBeenCalled();

  await user.keyboard('[ArrowDown]');
  expect(screen.getByDts('test-c')).toHaveFocus();
  expect(props.onChange).toHaveBeenCalledWith('c');
});

it('should loop through radio items when focussed', async () => {
  render(
    <RadioGroup orientation="horizontal" {...props} value="swimming">
      <Radio label="Swimming" value="swimming" dts="test-1" />
      <Radio label="Soccer" value="soccer" dts="test-2" />
    </RadioGroup>
  );
  const radio1 = screen.getByDts('test-1');
  await user.keyboard('[ArrowDown]');
  expect(props.onChange).toHaveBeenCalledTimes(0);
  await user.tab();
  await user.keyboard('asdf');
  expect(radio1).toHaveFocus();
  expect(radio1).toBeChecked();

  await user.keyboard('[ArrowRight][ArrowRight]');
  expect(props.onChange).toHaveBeenCalledTimes(2);
  expect(radio1).toHaveFocus();

  await user.keyboard('[ArrowLeft][ArrowLeft]');
  expect(props.onChange).toHaveBeenCalledTimes(4);
  expect(radio1).toHaveFocus();
});

it('should loop through radio items and skip disabled', async () => {
  render(
    <RadioGroup orientation="horizontal" {...props} value="soccer">
      <Radio disabled label="Swimming" value="swimming" dts="test-1" />
      <Radio label="Soccer" value="soccer" dts="test-2" />
      <Radio label="Badminton" value="badminton" dts="test-3" />
    </RadioGroup>
  );

  const radio2 = screen.getByDts('test-2');
  await user.tab();
  expect(radio2).toHaveFocus();

  await user.keyboard('[ArrowRight][ArrowRight][ArrowLeft][ArrowLeft]');
  expect(props.onChange).toHaveBeenCalledTimes(4);
  expect(radio2).toHaveFocus();
});

it('should allow other children', async () => {
  render(
    <RadioGroup {...props} value="radio-value-3">
      <Radio value="radio-value-1" label="Radio 1" dts="test-1" />
      <div className="divider" />
      <Radio value="radio-value-2" label="Radio 2" dts="test-2" />
    </RadioGroup>
  );
  const radio1 = screen.getByDts('test-1');
  const radio2 = screen.getByDts('test-2');
  radio1.focus();
  await user.keyboard('[ArrowDown]');
  expect(radio2).toHaveFocus();
});

it('should work with vertical orientation', async () => {
  render(
    <RadioGroup {...props} orientation="vertical" value="swimming">
      <Radio label="Swimming" value="swimming" dts="test-1" />
      <Radio disabled label="Soccer" value="soccer" dts="test-2" />
      <Radio label="Badminton" value="badminton" dts="test-3" />
    </RadioGroup>
  );
  const radio1 = screen.getByDts('test-1');

  expect(radio1).toBeChecked();
  await user.tab();
  await user.keyboard('[ArrowDown][ArrowDown][ArrowUp][ArrowUp]');
  expect(props.onChange).toHaveBeenCalledTimes(4);
  expect(radio1).toHaveFocus();
  await user.keyboard('[ArrowLeft][ArrowRight]');
  expect(props.onChange).toHaveBeenCalledTimes(4);
});

it('should point the deprecated inline prop to the horizontal orientation', () => {
  jest.spyOn(console, 'error').mockReturnValue();

  expect(() =>
    render(
      <RadioGroup name="hobbies" value="swimming" onChange={jest.fn()} inline>
        <Radio label="Swimming" value="swimming" />
      </RadioGroup>
    )
  ).toThrow('RadioGroup: the inline prop has been replaced by orientation="horizontal"');
});
