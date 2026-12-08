import React from 'react';
import { renderToString } from 'react-dom/server.node';
import { render, screen, user } from 'testing';
import AlertInput from '.';

describe('handleMouseEnter() and handleMouseLeave()', () => {
  it('should set `isPopoverVisible` to true/false if alert message exists', async () => {
    render(<AlertInput alertMessage="Hello" />);
    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

    await user.hover(screen.getByTestId('alert-input-wrapper'));

    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

    await user.unhover(screen.getByTestId('alert-input-wrapper'));

    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
  });

  it('should not set `isPopoverVisible` to true if no alert message exists', async () => {
    render(<AlertInput />);
    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

    await user.hover(screen.getByTestId('alert-input-wrapper'));
    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

    await user.unhover(screen.getByTestId('alert-input-wrapper'));
    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
  });
});

describe('handleInputFocus()', () => {
  it('should set `isFocused` to true, and `isPopoverVisible` if there is an alert message', async () => {
    const onFocus = jest.fn();
    render(<AlertInput alertMessage="Hello" onFocus={onFocus} />);

    await user.click(screen.getByClass('aui--alert-input__input'));

    expect(screen.getByTestId('alert-input-wrapper')).toHaveClass('aui--alert-input--focused');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('aui--popover-wrapper aui--alert-input__popover');
    expect(onFocus).toHaveBeenCalledTimes(1);
  });

  it('should set `isFocused` to true, but not `isPopoverVisible` if no alert message', async () => {
    const onFocus = jest.fn();
    render(<AlertInput onFocus={onFocus} />);

    await user.click(screen.getByClass('aui--alert-input__input'));

    expect(screen.getByTestId('alert-input-wrapper')).toHaveClass('aui--alert-input--focused');
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    expect(onFocus).toHaveBeenCalledTimes(1);
  });
});

describe('handleInputBlur ()', () => {
  it('should set `isFocused` and `isPopoverVisible` to false', async () => {
    render(<AlertInput />);

    await user.click(screen.getByClass('aui--alert-input__input'));
    await user.tab();

    expect(screen.getByTestId('alert-input-wrapper')).not.toHaveClass('aui--alert-input--focused');
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
  });

  it('should call `onBlur` if exists', async () => {
    const onBlur = jest.fn();
    render(<AlertInput onBlur={onBlur} />);

    await user.click(screen.getByClass('aui--alert-input__input'));
    await user.tab();
    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});

describe('render()', () => {
  it('should render with input props', () => {
    const props = {
      value: 100,
      type: 'number',
      min: 0,
      placeholder: 'Type a number',
      onValueChange: jest.fn(),
      onBlur: jest.fn(),
    };
    render(<AlertInput {...props} />);

    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('alert-input-wrapper')).toHaveClass('aui--alert-input');
    expect(screen.getByTestId('alert-input-wrapper')).not.toBeEmptyDOMElement();

    expect(screen.getByPlaceholderText('Type a number')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Type a number')).toHaveClass('aui--alert-input__input');
    expect(screen.getByPlaceholderText('Type a number')).toHaveAttribute('min', '0');
    expect(screen.getByPlaceholderText('Type a number')).toHaveAttribute('type', 'number');
    expect(screen.getByPlaceholderText('Type a number')).toHaveValue(100);
  });

  it('should also render with default props', async () => {
    render(<AlertInput alertMessage="test" />);

    await user.hover(screen.getByTestId('alert-input-wrapper'));
    expect(screen.getByTestId('alert-input-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('alert-input-wrapper')).toHaveClass('success');
    expect(screen.getByTestId('popover-wrapper')).toHaveAttribute('placement', 'bottom');
  });

  it('should render with addons', () => {
    const props = {
      prefixAddon: '$',
      suffixAddon: '.00',
    };
    render(<AlertInput {...props} />);

    expect(screen.queryAllByClass('aui--alert-input__addon')).toHaveLength(2);
    expect(screen.queryAllByClass('aui--alert-input__input')).toHaveLength(1);
    expect(screen.getByText('$')).toHaveClass('aui--alert-input__addon');
    expect(screen.getByText('.00')).toHaveClass('aui--alert-input__addon');
  });

  it('should render with disabled input', () => {
    const props = {
      value: 10000,
      disabled: true,
      prefixAddon: '$',
      suffixAddon: '.00',
    };
    render(<AlertInput {...props} />);

    expect(screen.queryAllByClass('aui--alert-input__addon')).toHaveLength(2);
    expect(screen.queryAllByClass('aui--alert-input__input')).toHaveLength(1);
    expect(screen.getByText('$')).toHaveClass('aui--alert-input__addon');
    expect(screen.getByText('.00')).toHaveClass('aui--alert-input__addon');
    expect(screen.getByTestId('alert-input-wrapper')).toHaveClass('aui--alert-input--disabled');
  });

  it('should render with alert status', () => {
    const props = {
      alertStatus: 'error',
    };
    render(<AlertInput {...props} />);
    expect(screen.getByTestId('alert-input-wrapper')).toHaveClass('aui--alert-input error');
  });

  it('should set correct theme for popover', async () => {
    let props = {
      alertStatus: 'error',
      alertMessage: 'something is wrong',
    };
    const view = render(<AlertInput {...props} />);
    await user.hover(screen.getByTestId('alert-input-wrapper'));
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-error');

    props.alertStatus = 'warning';
    view.rerender(<AlertInput {...props} />);
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-warn');
  });

  it('should set correct popoverPlacement position for popover', async () => {
    const props = {
      popoverPlacement: 'left',
      alertMessage: 'something is wrong',
    };
    render(<AlertInput {...props} />);
    await user.hover(screen.getByTestId('alert-input-wrapper'));
    expect(screen.getByTestId('popover-wrapper')).toHaveAttribute('placement', 'left');
  });
});

describe('accessibility', () => {
  it('should set aria-invalid and describe the input with the alert message when alertStatus is error', () => {
    render(<AlertInput alertStatus="error" alertMessage="something is wrong" />);

    const input = screen.getByClass('aui--alert-input__input');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('something is wrong');
  });

  it('should describe the input without marking it invalid when alertStatus is warning', () => {
    render(<AlertInput alertStatus="warning" alertMessage="check this" />);

    const input = screen.getByClass('aui--alert-input__input');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('check this');
  });

  it('should merge a consumer aria-describedby with the alert message id', () => {
    render(
      <>
        <span id="consumer-id">Hint</span>
        <AlertInput alertStatus="error" alertMessage="something is wrong" aria-describedby="consumer-id" />
      </>
    );

    expect(screen.getByClass('aui--alert-input__input')).toHaveAccessibleDescription('Hint something is wrong');
  });

  it('should keep a consumer aria-invalid when alertStatus is not error', () => {
    render(<AlertInput alertStatus="warning" aria-invalid="true" />);

    expect(screen.getByClass('aui--alert-input__input')).toHaveAttribute('aria-invalid', 'true');
  });

  it('should not set aria-invalid or aria-describedby without an error status or alert message', () => {
    render(<AlertInput />);

    const input = screen.getByClass('aui--alert-input__input');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).not.toHaveAttribute('aria-describedby');
  });

  it('should hydrate server markup without an id mismatch', () => {
    const element = <AlertInput alertStatus="error" alertMessage="Required" />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(element);
    document.body.appendChild(container);

    render(element, { container, hydrate: true });

    expect(screen.getByClass('aui--alert-input__input')).toHaveAccessibleDescription('Required');
  });

  it('should give each instance its own alert message id', () => {
    render(
      <>
        <AlertInput alertMessage="First" placeholder="first" />
        <AlertInput alertMessage="Second" placeholder="second" />
      </>
    );

    const first = screen.getByPlaceholderText('first');
    const second = screen.getByPlaceholderText('second');
    expect(first).toHaveAccessibleDescription('First');
    expect(second).toHaveAccessibleDescription('Second');
    expect(first.getAttribute('aria-describedby')).not.toBe(second.getAttribute('aria-describedby'));
  });
});

describe('ref', () => {
  it('should resolve to the AlertInput instance', () => {
    const ref = React.createRef();
    render(<AlertInput ref={ref} alertMessage="Hello" />);

    expect(ref.current).toBeInstanceOf(AlertInput);
    expect(ref.current.componentRef.current).toBe(screen.getByTestId('alert-input-wrapper'));
  });
});
