import React from 'react';
import { render, screen, user } from 'testing';
import Radio from '.';
import RadioGroup from '../RadioGroup';

let props;

beforeEach(() => {
  props = {
    name: 'radio-name',
    value: 'radio-value',
    label: 'Radio 1',
    dts: 'radio-dts',
    id: 'radio-id',
    className: 'radio-class',
    disabled: false,
    checked: false,
    onChange: jest.fn(),
  };
});

it('should render with props', () => {
  render(<Radio {...props} checked />);
  expect(screen.getByTestId('radio-wrapper')).toHaveTextContent('Radio 1');
  expect(screen.getByTestId('radio-wrapper')).toHaveAttribute('data-test-selector', 'radio-dts');
  expect(screen.getByTestId('radio-input')).toHaveAttribute('type', 'radio');
  expect(screen.getByTestId('radio-input')).toHaveAttribute('name', 'radio-name');
  expect(screen.getByTestId('radio-input')).toBeChecked();
});

it('should let the role be overridden', () => {
  render(<Radio {...props} role="menuitemradio" />);
  expect(screen.getByRole('menuitemradio')).toBe(screen.getByTestId('radio-wrapper'));
});

it('should not render label if props.label is undefined', () => {
  delete props.label;
  render(<Radio {...props} />);
  expect(screen.getByTestId('radio-wrapper')).toHaveTextContent('');
});

it('should trigger `props.onChange` when the radio button is clicked', async () => {
  render(<Radio {...props} />);
  await user.click(screen.getByTestId('radio-input'));
  expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('should be able to activate via keyboard when no radio is selected', async () => {
  render(<Radio {...props} value="" />);
  expect(props.onChange).toHaveBeenCalledTimes(0);
  await user.keyboard('[Tab]');
  await user.keyboard('[Enter]');
  expect(props.onChange).toHaveBeenCalledTimes(1);
  await user.keyboard('[Enter]');
  expect(props.onChange).toHaveBeenCalledTimes(2);
});

it('should call a consumer `onKeyDown` but not `onChange` when disabled', async () => {
  const onKeyDown = jest.fn();
  render(<Radio {...props} disabled onKeyDown={onKeyDown} />);

  screen.getByTestId('radio-wrapper').focus();
  await user.keyboard('[Space]');
  expect(props.onChange).not.toHaveBeenCalled();
  expect(onKeyDown).toHaveBeenCalledTimes(1);
});

it('should call a consumer `onKeyDown` and `onChange` when enabled', async () => {
  const onKeyDown = jest.fn();
  render(<Radio {...props} onKeyDown={onKeyDown} />);

  screen.getByTestId('radio-wrapper').focus();
  await user.keyboard('[Space]');
  expect(props.onChange).toHaveBeenCalledTimes(1);
  expect(onKeyDown).toHaveBeenCalledTimes(1);
});

it('should be tabbable outside a group unless disabled', () => {
  const view = render(<Radio {...props} />);
  expect(screen.getByTestId('radio-wrapper')).toHaveAttribute('tabindex', '0');

  view.rerender(<Radio {...props} disabled />);
  expect(screen.getByTestId('radio-wrapper')).toHaveAttribute('tabindex', '-1');
});

it('should only make the selected radio tabbable when the group value is 0', () => {
  render(
    <RadioGroup name="radio-group-name" value={0} onChange={jest.fn()}>
      <Radio value={0} label="Zero" />
      <Radio value={1} label="One" />
    </RadioGroup>
  );

  const radios = screen.getAllByTestId('radio-wrapper');
  expect(radios[0]).toHaveAttribute('tabindex', '0');
  expect(radios[1]).toHaveAttribute('tabindex', '-1');
});

it('should keep a disabled radio out of the tab order when nothing in the group is selected', () => {
  render(
    <RadioGroup name="radio-group-name" value="" onChange={jest.fn()}>
      <Radio value="a" label="A" />
      <Radio value="b" label="B" disabled />
    </RadioGroup>
  );

  const radios = screen.getAllByTestId('radio-wrapper');
  expect(radios[0]).toHaveAttribute('tabindex', '0');
  expect(radios[1]).toHaveAttribute('tabindex', '-1');
});
