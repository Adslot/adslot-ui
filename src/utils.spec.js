import React from 'react';
import { render, screen, user } from 'testing';
import { getButtonProps } from './utils';

describe('getButtonProps()', () => {
  const Component = ({ onClick, ariaLabel, disabled, children }) => (
    <div data-testid="target" {...getButtonProps(onClick, ariaLabel, disabled)}>
      {children}
    </div>
  );

  it('should return no button props when onClick is not a function', () => {
    render(<Component />);
    expect(screen.getByTestId('target')).not.toHaveAttribute('role');
    expect(screen.getByTestId('target')).not.toHaveAttribute('tabindex');
  });

  it('should render a focusable button when onClick is a function', () => {
    render(<Component onClick={jest.fn()} />);
    expect(screen.getByTestId('target')).toHaveAttribute('role', 'button');
    expect(screen.getByTestId('target')).toHaveAttribute('tabindex', '0');
  });

  it('should return the label with the button props when onClick is a function', () => {
    render(<Component onClick={jest.fn()} ariaLabel="Do it" />);
    expect(screen.getByRole('button', { name: 'Do it' })).toBe(screen.getByTestId('target'));
  });

  it('should not return an aria-label key when no label is given', () => {
    expect(getButtonProps(jest.fn())).not.toHaveProperty('aria-label');
  });

  it('should return no props at all, including the label, when onClick is not a function', () => {
    expect(getButtonProps(undefined, 'Do it')).toEqual({});
  });

  it('should render a labelled disabled button outside the tab order when disabled', async () => {
    render(<Component onClick={jest.fn()} ariaLabel="Do it" disabled />);

    const target = screen.getByRole('button', { name: 'Do it' });
    expect(target).toHaveAttribute('aria-disabled', 'true');
    expect(target).not.toHaveAttribute('tabindex');

    await user.tab();
    expect(target).not.toHaveFocus();
  });

  it('should return only the button role and disabled state when disabled without a label', () => {
    expect(getButtonProps(jest.fn(), undefined, true)).toStrictEqual({ role: 'button', 'aria-disabled': true });
  });

  it('should return no props at all when disabled and onClick is not a function', () => {
    expect(getButtonProps(undefined, 'Do it', true)).toEqual({});
  });

  it('should not mark an enabled button as disabled', () => {
    render(<Component onClick={jest.fn()} disabled={false} />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-disabled');
    expect(screen.getByRole('button')).toHaveAttribute('tabindex', '0');
  });

  it('should call onClick when pressing Enter or Space', async () => {
    const onClick = jest.fn();
    render(<Component onClick={onClick} />);

    await user.tab();
    expect(screen.getByTestId('target')).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(onClick).toHaveBeenCalledTimes(1);

    await user.keyboard('[Space]');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('should not call onClick when pressing other keys', async () => {
    const onClick = jest.fn();
    render(<Component onClick={onClick} />);

    await user.tab();
    await user.keyboard('[ArrowDown]a');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('should not call onClick when the key event comes from a child element', async () => {
    const onClick = jest.fn();
    render(
      <Component onClick={onClick}>
        <button type="button">child</button>
      </Component>
    );

    screen.getByText('child').focus();
    await user.keyboard('[Enter][Space]');
    expect(onClick).not.toHaveBeenCalled();
  });
});
