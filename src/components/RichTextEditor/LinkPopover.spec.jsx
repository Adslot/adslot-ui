import React from 'react';
import { render, screen } from 'testing';
import LinkPopover from './LinkPopover';

const renderPopover = (props) =>
  render(
    <LinkPopover
      initialUrl=""
      canRemove={false}
      onApply={jest.fn()}
      onRemove={jest.fn()}
      onClose={jest.fn()}
      {...props}
    />
  );

it('should report a prop type error when anchorEl is not a DOM element', () => {
  jest.spyOn(console, 'error').mockReturnValue();

  renderPopover({ anchorEl: {} });

  expect(screen.getByTestId('link-popover')).toBeInTheDocument();
  expect(console.error).toHaveBeenCalledWith(
    expect.stringContaining('Failed %s type'),
    'prop',
    expect.stringContaining('Invalid prop `anchorEl` supplied to `LinkPopover`'),
    expect.any(String)
  );
});

it('should not report a prop type error when anchorEl is a DOM element', () => {
  jest.spyOn(console, 'error').mockReturnValue();

  renderPopover({ anchorEl: document.createElement('button') });

  expect(console.error).not.toHaveBeenCalled();
});
