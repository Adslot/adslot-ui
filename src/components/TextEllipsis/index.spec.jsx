import React from 'react';
import { render, screen, user } from 'testing';
import TextEllipsis from '.';

it('should render with defaults', () => {
  render(<TextEllipsis>Sample text</TextEllipsis>);
  expect(screen.getByTestId('popover-element')).toBeInTheDocument();
  expect(screen.getByTestId('popover-element')).toHaveClass('aui--text-ellipsis-wrapper');

  expect(screen.getByTestId('text-ellipsis')).toBeInTheDocument();
  expect(screen.getByTestId('text-ellipsis')).toHaveClass('text-ellipsis-component');
  expect(screen.getByTestId('text-ellipsis')).toHaveTextContent('Sample text');
});

it('should render with no popover when text length is less than max length', async () => {
  Object.defineProperty(HTMLElement.prototype, 'scrollWidth', { configurable: true, value: 20 });
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 50 });

  render(<TextEllipsis>this is a test</TextEllipsis>);
  await user.hover(screen.getByTestId('text-ellipsis'));

  expect(screen.getByTestId('popover-element')).toBeInTheDocument();
  expect(screen.getByTestId('text-ellipsis')).toBeInTheDocument();
  expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
});

it('should render with popover when text length is more than max length', async () => {
  Object.defineProperty(HTMLElement.prototype, 'scrollWidth', { configurable: true, value: 100 });
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 50 });

  render(<TextEllipsis>this is a test</TextEllipsis>);
  await user.hover(screen.getByTestId('text-ellipsis'));

  expect(screen.getByTestId('popover-element')).toBeInTheDocument();
  expect(screen.getByTestId('text-ellipsis')).toBeInTheDocument();
  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
});

it('should dismiss the hovered popover with Escape', async () => {
  Object.defineProperty(HTMLElement.prototype, 'scrollWidth', { configurable: true, value: 100 });
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 50 });

  render(<TextEllipsis>this is a test</TextEllipsis>);
  await user.hover(screen.getByTestId('text-ellipsis'));
  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

  await user.keyboard('[Escape]');
  expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
});

it('should open the popover on click when popoverProps sets triggers to click', async () => {
  Object.defineProperty(HTMLElement.prototype, 'scrollWidth', { configurable: true, value: 100 });
  Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, value: 50 });

  render(<TextEllipsis popoverProps={{ triggers: 'click' }}>this is a test</TextEllipsis>);
  await user.click(screen.getByTestId('text-ellipsis'));

  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
});

it('should report a prop type error when popoverProps has an invalid triggers value', () => {
  jest.spyOn(console, 'error').mockReturnValue();

  render(<TextEllipsis popoverProps={{ triggers: 'invalid' }}>this is a test</TextEllipsis>);

  expect(console.error).toHaveBeenCalledWith(
    expect.stringContaining('Failed %s type'),
    'prop',
    expect.stringContaining('Invalid prop `popoverProps.triggers` supplied to `TextEllipsis`'),
    expect.any(String)
  );
});

it('should report a prop type error when popoverProps has an invalid strategy value', () => {
  jest.spyOn(console, 'error').mockReturnValue();

  render(<TextEllipsis popoverProps={{ strategy: 'invalid' }}>this is a test</TextEllipsis>);

  expect(console.error).toHaveBeenCalledWith(
    expect.stringContaining('Failed %s type'),
    'prop',
    expect.stringContaining('Invalid prop `popoverProps.strategy` of value `invalid` supplied to `TextEllipsis`'),
    expect.any(String)
  );
});

it('should not report a prop type error when popoverProps has a valid strategy value', () => {
  jest.spyOn(console, 'error').mockReturnValue();

  render(<TextEllipsis popoverProps={{ strategy: 'fixed' }}>this is a test</TextEllipsis>);

  expect(console.error).not.toHaveBeenCalled();
});
