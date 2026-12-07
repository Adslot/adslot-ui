import React from 'react';
import { render, screen, user } from 'testing';
import HelpIconPopover from '.';

it('should render with defaults', async () => {
  render(<HelpIconPopover id="tired-help">Have some coffee.</HelpIconPopover>);
  expect(screen.getByTestId('help-icon-popover-wrapper')).toHaveAttribute('data-test-selector', 'tired-help');
  expect(screen.getByTestId('popover-element')).toBeInTheDocument();
  expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

  await user.hover(screen.getByTestId('help-icon-popover-trigger'));
  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('popover-content')).toHaveTextContent('Have some coffee.');
});

it('should render the trigger as a focusable button', () => {
  render(<HelpIconPopover id="tired-help">Have some coffee.</HelpIconPopover>);

  const trigger = screen.getByTestId('help-icon-popover-trigger');
  expect(trigger).toHaveAttribute('role', 'button');
  expect(trigger).toHaveAttribute('tabindex', '0');
  expect(trigger).toHaveAttribute('aria-label', 'Help');
});

it('should show the popover when the trigger receives focus', async () => {
  render(<HelpIconPopover id="tired-help">Have some coffee.</HelpIconPopover>);
  expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

  await user.tab();

  expect(screen.getByTestId('help-icon-popover-trigger')).toHaveFocus();
  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('popover-content')).toHaveTextContent('Have some coffee.');
});

it('should dismiss the popover with Escape and keep focus on the trigger', async () => {
  render(<HelpIconPopover id="tired-help">Have some coffee.</HelpIconPopover>);

  await user.tab();
  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

  await user.keyboard('[Escape]');
  expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
  expect(screen.getByTestId('help-icon-popover-trigger')).toHaveFocus();
});

it('should dismiss a hovered popover with Escape', async () => {
  render(<HelpIconPopover id="tired-help">Have some coffee.</HelpIconPopover>);

  await user.hover(screen.getByTestId('help-icon-popover-trigger'));
  expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

  await user.keyboard('[Escape]');
  expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
});

it('should describe the trigger with the tooltip text', async () => {
  render(<HelpIconPopover id="tired-help">Have some coffee.</HelpIconPopover>);

  await user.tab();

  expect(screen.getByTestId('help-icon-popover-trigger')).toHaveAccessibleDescription('Have some coffee.');
  expect(screen.getByRole('tooltip')).toHaveTextContent('Have some coffee.');
});

it('should give each popover a distinct tooltip id', () => {
  render(
    <>
      <HelpIconPopover id="first-help">Have some coffee.</HelpIconPopover>
      <HelpIconPopover id="second-help">Have some tea.</HelpIconPopover>
    </>
  );

  const [first, second] = screen.getAllByTestId('help-icon-popover-trigger');
  expect(first.getAttribute('aria-describedby')).not.toEqual(second.getAttribute('aria-describedby'));
});

it('should allow custom placement positions', async () => {
  render(
    <HelpIconPopover id="tired-help" placement="bottom">
      Have some coffee.
    </HelpIconPopover>
  );

  await user.hover(screen.getByTestId('help-icon-popover-trigger'));
  expect(screen.getByTestId('popover-wrapper')).toHaveAttribute('placement', 'bottom');
});
