import React from 'react';
import { render, screen, user } from 'testing';
import { getButtonProps } from './utils';

describe('getButtonProps()', () => {
  const Component = ({ onClick, ariaLabel, children }) => (
    <div data-testid="target" {...getButtonProps(onClick, ariaLabel)}>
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
