import React from 'react';
import { render, screen, user } from 'testing';
import TreePickerNodeExpander from '.';

it('should render with default isLoading false', async () => {
  const onClickMock = jest.fn();
  render(<TreePickerNodeExpander onClick={onClickMock} />);

  expect(screen.getByTestId('grid-cell-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveAttribute('data-test-selector', 'expander');
  expect(screen.queryByTestId('spinner-wrapper')).not.toBeInTheDocument();

  await user.click(screen.getByTestId('grid-cell-wrapper'));
  expect(onClickMock).toHaveBeenCalledTimes(1);
});

it('should expose the expander as a button named Expand', () => {
  render(<TreePickerNodeExpander onClick={jest.fn()} />);
  expect(screen.getByRole('button', { name: 'Expand' })).toBeInTheDocument();
});

it('should render with isLoading true', async () => {
  const onClickMock = jest.fn();
  render(<TreePickerNodeExpander onClick={onClickMock} isLoading />);

  expect(screen.getByTestId('grid-cell-wrapper')).not.toBeEmptyDOMElement();
  expect(screen.getByTestId('spinner-wrapper')).toBeInTheDocument();
  await user.click(screen.getByTestId('grid-cell-wrapper'));
  expect(onClickMock).toHaveBeenCalledTimes(0);
});

it('should not be a tab stop or respond to Enter when disabled', async () => {
  const onClickMock = jest.fn();
  render(<TreePickerNodeExpander onClick={onClickMock} disabled />);

  const expander = screen.getByTestId('grid-cell-wrapper');
  expect(expander).not.toHaveAttribute('role');
  expect(expander).not.toHaveAttribute('tabindex');

  await user.tab();
  await user.keyboard('[Enter]');
  await user.click(expander);
  expect(onClickMock).toHaveBeenCalledTimes(0);
});

it('should respond to Enter when enabled', async () => {
  const onClickMock = jest.fn();
  render(<TreePickerNodeExpander onClick={onClickMock} />);

  await user.tab();
  await user.keyboard('[Enter]');
  expect(onClickMock).toHaveBeenCalledTimes(1);
});
