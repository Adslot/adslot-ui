import React from 'react';
import { render, screen, user } from 'testing';
import Pill from '.';

it('is not clickable by default', () => {
  render(<Pill>Test</Pill>);
  const pill = screen.getByClass('aui--pill');
  expect(pill).not.toHaveClass('aui-clickable');
  expect(pill).toHaveTextContent('Test');
});

it('supports custom className', () => {
  render(<Pill className="test">Test</Pill>);
  expect(screen.getByClass('aui--pill')).toHaveClass('test');
});

it('supports size prop', () => {
  render(<Pill size="large">Test</Pill>);
  expect(screen.getByClass('aui--pill')).toHaveClass('aui-large');
});

it('is clickable if onClick is given', async () => {
  const onClick = jest.fn();
  render(<Pill onClick={onClick}>Test</Pill>);
  const pill = screen.getByClass('aui--pill');
  expect(pill).toHaveClass('aui-clickable');

  await user.click(pill);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('renders as a button and triggers onClick with Enter or Space when onClick is given', async () => {
  const onClick = jest.fn();
  render(<Pill onClick={onClick}>Test</Pill>);

  const pill = screen.getByClass('aui--pill');
  expect(pill).toHaveAttribute('role', 'button');
  expect(pill).toHaveAttribute('tabindex', '0');

  await user.tab();
  expect(pill).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(onClick).toHaveBeenCalledTimes(1);

  await user.keyboard('[Space]');
  expect(onClick).toHaveBeenCalledTimes(2);
});

it('is not focusable when onClick is not given', () => {
  render(<Pill>Test</Pill>);
  const pill = screen.getByClass('aui--pill');
  expect(pill).not.toHaveAttribute('role');
  expect(pill).not.toHaveAttribute('tabindex');
});

it('supports dts', () => {
  render(<Pill dts="test-dts">Test</Pill>);
  expect(screen.getByClass('aui--pill')).toHaveAttribute('data-test-selector', 'test-dts');
});

it('keeps the consumer aria-label, tabIndex and onKeyDown when onClick is given', async () => {
  const onClick = jest.fn();
  const onKeyDown = jest.fn();
  render(
    <Pill onClick={onClick} onKeyDown={onKeyDown} aria-label="Remove filter" tabIndex={-1}>
      Active
    </Pill>
  );
  const pill = screen.getByRole('button', { name: 'Remove filter' });
  expect(pill).toHaveAttribute('tabindex', '-1');

  pill.focus();
  await user.keyboard('{Enter}');

  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onKeyDown).toHaveBeenCalledTimes(1);
});

it('calls the consumer onKeyDown for any key on a pill without onClick', async () => {
  const onKeyDown = jest.fn();
  render(
    <Pill onKeyDown={onKeyDown} tabIndex={0}>
      Active
    </Pill>
  );

  screen.getByClass('aui--pill').focus();
  await user.keyboard('a{Enter}');

  expect(onKeyDown).toHaveBeenCalledTimes(2);
  expect(screen.getByClass('aui--pill')).not.toHaveAttribute('role');
});
