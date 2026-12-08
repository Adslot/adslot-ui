import React from 'react';
import { render, screen, user, fireEvent, act } from 'testing';
import Search from '.';
import SvgSymbol from '../SvgSymbol';
import Spinner from '../Spinner';

const props = {
  className: 'additional-class',
  dts: 'test-dts',
  placeholder: 'search',
  value: 'abc',
  onChange: jest.fn(),
  onSearch: jest.fn(),
};

it('should render with defaults', () => {
  render(<Search onSearch={props.onSearch} />);

  expect(screen.getByTestId('search-wrapper')).toHaveClass('aui--search-component');
  expect(screen.queryByTestId('spinner-wrapper')).not.toBeInTheDocument();
  expect(screen.queryByTestId('search-button')).not.toBeInTheDocument();

  expect(screen.getByTestId('search-input')).toHaveClass('aui--search-component-input');
  expect(screen.getByTestId('search-input')).toHaveAttribute('placeholder', '');
  expect(screen.getByTestId('search-input')).toHaveValue('');
  expect(screen.getByTestId('search-input')).toBeEnabled();

  expect(screen.getByTestId('search-icon')).toBeInTheDocument();
  expect(screen.getByTestId('search-icon')).toHaveClass('search-icon');
});

it('should render a search button if searchOnEnter and showSearchButton are true', () => {
  render(<Search onSearch={props.onSearch} searchOnEnter />);
  expect(screen.getByTestId('search-button')).toBeInTheDocument();
  expect(screen.getByTestId('search-icon')).toBeInTheDocument();
  expect(screen.getByTestId('search-button')).toContainElement(screen.getByTestId('search-icon'));
  expect(screen.getByTestId('search-icon')).toHaveClass('search-icon');
});

it('should render a spinner if searchOnEnter and isLoading are true', () => {
  render(<Search onSearch={props.onSearch} searchOnEnter isLoading />);
  expect(screen.getByTestId('search-button')).toBeInTheDocument();
  expect(screen.queryByTestId('search-icon')).not.toBeInTheDocument();
  expect(screen.getByTestId('spinner')).toBeInTheDocument();
  expect(screen.getByTestId('search-button')).toContainElement(screen.getByTestId('spinner'));
  expect(screen.getByTestId('spinner')).toHaveClass('spinner-small');
});

it('should render with given props', () => {
  render(<Search {...props} />);

  expect(screen.getByTestId('search-wrapper')).toHaveClass('aui--search-component additional-class');
  expect(screen.getByTestId('search-wrapper')).toHaveAttribute('data-test-selector', 'test-dts');

  expect(screen.getByTestId('search-input')).toHaveAttribute('placeholder', 'search');
  expect(screen.getByTestId('search-input')).toHaveValue('abc');
});

it('should throw warning if value is provided without onChange', () => {
  jest.spyOn(console, 'warn').mockImplementationOnce(() => {});
  render(<Search value="foo" onSearch={props.onSearch} />);

  expect(console.warn).toHaveBeenCalledWith(
    'Failed prop type: You have provided a `value` prop to Search Component without an `onChange` handler. This will render a read-only field.'
  );
});

it('should disable input when disabled is true', () => {
  render(<Search onSearch={props.onSearch} disabled />);
  expect(screen.getByTestId('search-input')).toBeDisabled();
});

it('should trigger `onBlur` when blur the search input', async () => {
  const onBlur = jest.fn();
  render(<Search {...props} onBlur={onBlur} />);

  await user.tab();
  expect(screen.getByTestId('search-input')).toHaveFocus();
  expect(onBlur).toHaveBeenCalledTimes(0);

  await user.tab();
  expect(screen.getByTestId('search-input')).not.toHaveFocus();
  expect(onBlur).toHaveBeenCalledTimes(1);
});

describe('Icons', () => {
  it('should render given search icons', () => {
    const icons = {
      search: <SvgSymbol href="svg_path" />,
    };
    render(<Search icons={icons} onSearch={props.onSearch} />);
    expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute('href', 'svg_path');
  });

  it('should render given cancel icons', () => {
    const icons = {
      close: <SvgSymbol href="svg_path" />,
    };
    render(<Search {...props} icons={icons} />);
    expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute('href', 'svg_path');
  });

  it('should render given loading spinner if isLoading is true', () => {
    const icons = {
      loader: <Spinner size="small" />,
    };
    render(<Search icons={icons} onSearch={props.onSearch} isLoading />);
    expect(screen.getByTestId('spinner-wrapper')).toBeInTheDocument();
  });
});

describe('Clear Button', () => {
  it('should render clear button when value is not empty and search button is not shown', () => {
    render(<Search {...props} />);
    expect(screen.getByTestId('close-icon')).toBeInTheDocument();
    expect(screen.getByTestId('close-icon')).toHaveClass('cancel-icon');
  });

  it('should fire onChange, onSearch and onClear when clear button is clicked', async () => {
    const callbacks = {
      onChange: jest.fn(),
      onSearch: jest.fn(),
      onClear: jest.fn(),
    };
    render(<Search {...props} {...callbacks} />);
    expect(screen.getByTestId('search-icon-wrapper')).toHaveClass('aui--search-component-icon');
    await user.click(screen.getByTestId('search-icon-wrapper'));

    expect(callbacks.onChange).toHaveBeenCalledTimes(1);
    expect(callbacks.onChange).toHaveBeenCalledWith('');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(1);
    expect(callbacks.onSearch).toHaveBeenCalledWith('');
    expect(callbacks.onClear).toHaveBeenCalledTimes(1);
    expect(callbacks.onClear).toHaveBeenCalledWith('');
  });

  it('should render the clear icon as a button and clear with Enter or Space', async () => {
    const callbacks = {
      onChange: jest.fn(),
      onClear: jest.fn(),
    };
    render(<Search {...props} {...callbacks} />);

    const clearIconWrapper = screen.getByTestId('search-icon-wrapper');
    expect(clearIconWrapper).toHaveAttribute('role', 'button');
    expect(clearIconWrapper).toHaveAttribute('tabindex', '0');

    await user.tab();
    expect(screen.getByTestId('search-input')).toHaveFocus();
    await user.tab();
    expect(clearIconWrapper).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(callbacks.onChange).toHaveBeenCalledTimes(1);
    expect(callbacks.onChange).toHaveBeenCalledWith('');
    expect(callbacks.onClear).toHaveBeenCalledTimes(1);
    expect(callbacks.onClear).toHaveBeenCalledWith('');

    await user.tab();
    expect(clearIconWrapper).toHaveFocus();
    await user.keyboard('[Space]');
    expect(callbacks.onClear).toHaveBeenCalledTimes(2);
  });

  it('should name the clear icon and keep focus on the input after clearing from the keyboard', async () => {
    render(<Search onSearch={props.onSearch} searchOnEnter showSearchButton />);

    await user.type(screen.getByTestId('search-input'), 'abc');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Clear search' })).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(screen.getByTestId('search-input')).toHaveValue('');
    expect(screen.getByTestId('search-input')).toHaveFocus();
  });

  it('should keep focus on the input after clearing with the mouse', async () => {
    render(<Search onSearch={props.onSearch} />);

    await user.type(screen.getByTestId('search-input'), 'abc');
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByTestId('search-input')).toHaveValue('');
    expect(screen.getByTestId('search-input')).toHaveFocus();
  });

  it('should forward the ref as the input element', () => {
    const ref = React.createRef();
    render(<Search onSearch={props.onSearch} ref={ref} />);
    expect(ref.current).toBe(screen.getByTestId('search-input'));
  });

  it('should not make the icon focusable when the value is empty', () => {
    render(<Search onSearch={props.onSearch} />);

    const iconWrapper = screen.getByTestId('search-icon-wrapper');
    expect(iconWrapper).not.toHaveAttribute('role');
    expect(iconWrapper).not.toHaveAttribute('tabindex');
  });

  it('should not make the clear icon operable when disabled', async () => {
    const onClear = jest.fn();
    const onChange = jest.fn();
    render(<Search {...props} onChange={onChange} onClear={onClear} disabled />);

    const iconWrapper = screen.getByTestId('search-icon-wrapper');
    expect(iconWrapper).not.toHaveAttribute('role');
    expect(iconWrapper).not.toHaveAttribute('tabindex');

    await user.tab();
    await user.keyboard('[Enter]');
    await user.click(iconWrapper);
    expect(onClear).toHaveBeenCalledTimes(0);
    expect(onChange).toHaveBeenCalledTimes(0);
  });

  it('should not make the clear icon operable when disabled and searchOnEnter is true', () => {
    render(<Search {...props} searchOnEnter disabled />);

    const clearIcon = screen.getByClass('aui--search-component-icon with-button');
    expect(clearIcon).not.toHaveAttribute('role');
    expect(clearIcon).not.toHaveAttribute('tabindex');
  });

  it('should make the clear icon keyboard-operable when searchOnEnter is true', async () => {
    const onClear = jest.fn();
    render(<Search {...props} searchOnEnter onClear={onClear} />);

    const clearIcon = screen.getByClass('aui--search-component-icon with-button');
    expect(clearIcon).toHaveAttribute('role', 'button');
    expect(clearIcon).toHaveAttribute('tabindex', '0');

    await user.tab();
    await user.tab();
    expect(clearIcon).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onClear).toHaveBeenCalledWith('');

    await user.tab();
    expect(clearIcon).toHaveFocus();
    await user.keyboard('[Space]');
    expect(onClear).toHaveBeenCalledTimes(2);
  });

  it('should not fire onSearch if searchOnEnter is true', async () => {
    const callbacks = {
      onSearch: jest.fn(),
    };

    render(<Search {...callbacks} searchOnEnter />);
    await user.type(screen.getByTestId('search-input'), 'a');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(0);

    await user.click(screen.getByTestId('close-icon'));
    expect(callbacks.onSearch).toHaveBeenCalledTimes(0);
  });

  it('should fire onSearch when clicking "X" icon if searchOnEnter is false', async () => {
    const callbacks = {
      onSearch: jest.fn(),
    };

    render(<Search {...callbacks} />);
    await user.type(screen.getByTestId('search-input'), 'a');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(1);

    await user.click(screen.getByTestId('close-icon'));
    expect(callbacks.onSearch).toHaveBeenCalledTimes(2);
    expect(callbacks.onSearch).toHaveBeenNthCalledWith(2, '');
  });

  it('should clear its own value state if onChange is not provided', async () => {
    render(<Search onSearch={props.onSearch} />);
    await user.type(screen.getByTestId('search-input'), 'foo');
    expect(screen.getByTestId('search-input')).toHaveValue('foo');

    expect(screen.getByTestId('close-icon')).toBeInTheDocument();
    expect(screen.getByTestId('close-icon')).toHaveClass('cancel-icon');
    await user.click(screen.getByTestId('close-icon'));
    expect(screen.getByTestId('search-input')).toHaveValue('');
  });
});

describe('Value Changed', () => {
  it('should fire onChange and onSearch with the latest value when value changed', async () => {
    const callbacks = {
      onChange: jest.fn(),
      onSearch: jest.fn(),
    };
    render(<Search {...callbacks} />);

    await user.type(screen.getByTestId('search-input'), 'v');
    expect(callbacks.onChange).toHaveBeenCalledTimes(1);
    expect(callbacks.onChange).toHaveBeenCalledWith('v');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(1);
    expect(callbacks.onSearch).toHaveBeenCalledWith('v');
  });

  it('should fire onSearch immediately when debounceInterval is not set', async () => {
    const callbacks = {
      onSearch: jest.fn(),
    };
    render(<Search {...callbacks} />);

    await user.type(screen.getByTestId('search-input'), 'new-value');

    expect(callbacks.onSearch).toHaveBeenCalledWith('new-value');
  });

  it('should not fire onSearch when value changed if searchOnEnter is true', async () => {
    const callbacks = {
      onSearch: jest.fn(),
    };
    render(<Search {...callbacks} searchOnEnter />);
    await user.type(screen.getByTestId('search-input'), 'new-value');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(0);
  });

  it('should fire onSearch when searchOnEnter is true and search button is clicked', async () => {
    const callbacks = {
      onSearch: jest.fn(),
    };
    render(<Search {...callbacks} searchOnEnter />);

    await user.type(screen.getByTestId('search-input'), 'some-value');
    await user.click(screen.getByTestId('search-button'), { preventDefault: jest.fn() });

    expect(callbacks.onSearch).toHaveBeenCalledTimes(1);
    expect(callbacks.onSearch).toHaveBeenCalledWith('some-value');
  });

  it('should fire onSearch when searchOnEnter is true and ENTER key is pressed', async () => {
    const callbacks = {
      onSearch: jest.fn(),
      onChange: jest.fn(),
    };
    render(<Search {...callbacks} searchOnEnter />);
    await user.click(screen.getByTestId('search-input'));
    await user.keyboard('[Enter]');

    expect(callbacks.onChange).toHaveBeenCalledTimes(0);
    expect(callbacks.onSearch).toHaveBeenCalledTimes(1);

    await user.type(screen.getByTestId('search-input'), 'a');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(1);
    expect(callbacks.onChange).toHaveBeenCalledTimes(1);
  });

  it('should not fire onSearch when pressed enter key if searchOnEnter is false', async () => {
    const callbacks = {
      onSearch: jest.fn(),
    };
    render(<Search {...callbacks} searchOnEnter={false} />);
    await user.click(screen.getByTestId('search-input'));
    await user.keyboard('[Enter]');
    expect(callbacks.onSearch).toHaveBeenCalledTimes(0);
  });
});

describe('Debounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should fire onSearch once when an inline onSearch re-renders on every value change', () => {
    const onSearch = jest.fn();
    const SearchWithState = () => {
      const [value, setValue] = React.useState('');
      return (
        <Search
          value={value}
          onChange={setValue}
          onSearch={(searchValue) => onSearch(searchValue)}
          debounceInterval={200}
        />
      );
    };
    render(<SearchWithState />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'a' } });
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'ab' } });
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'abc' } });

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('abc');
  });

  it('should debounce onSearch calls when debounceInterval is set', () => {
    const onSearch = jest.fn();
    render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'n' } });
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'ne' } });
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'new' } });
    expect(onSearch).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(199);
    });
    expect(onSearch).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('new');
  });

  it('should not fire onSearch after unmount', () => {
    const onSearch = jest.fn();
    const { unmount } = render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'a' } });
    unmount();

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).not.toHaveBeenCalled();
  });

  it('should search a pending value immediately when debounceInterval changes', () => {
    const onSearch = jest.fn();
    const { rerender } = render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'a' } });
    rerender(<Search onSearch={onSearch} debounceInterval={300} />);

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('a');
  });

  it('should fire onSearch once with the last value when typing at a fixed interval', () => {
    const onSearch = jest.fn();
    render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'a' } });
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'ab' } });

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('ab');
  });

  it('should fire onSearch immediately on ENTER when searchOnEnter is true', () => {
    const onSearch = jest.fn();
    render(<Search onSearch={onSearch} searchOnEnter debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'abc' } });
    fireEvent.keyPress(screen.getByTestId('search-input'), { key: 'Enter', code: 'Enter', charCode: 13 });

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('abc');

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('should fire onSearch immediately when the search button is clicked', () => {
    const onSearch = jest.fn();
    render(<Search onSearch={onSearch} searchOnEnter debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'abc' } });
    fireEvent.click(screen.getByTestId('search-button'));

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('abc');

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('should fire onSearch immediately on clear and cancel the pending search', () => {
    const onSearch = jest.fn();
    render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'a' } });
    fireEvent.click(screen.getByTestId('close-icon'));

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('');

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).not.toHaveBeenCalledWith('a');
  });

  it('should cancel the pending search when ENTER fires it immediately', () => {
    const onSearch = jest.fn();
    const { rerender } = render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'abc' } });
    rerender(<Search onSearch={onSearch} searchOnEnter debounceInterval={200} />);
    fireEvent.keyPress(screen.getByTestId('search-input'), { key: 'Enter', code: 'Enter', charCode: 13 });

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('abc');

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('should keep debouncing typing after an immediate search', () => {
    const onSearch = jest.fn();
    render(<Search onSearch={onSearch} debounceInterval={200} />);

    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'a' } });
    fireEvent.click(screen.getByTestId('close-icon'));
    fireEvent.change(screen.getByTestId('search-input'), { target: { value: 'b' } });

    expect(onSearch).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenCalledTimes(2);
    expect(onSearch).toHaveBeenLastCalledWith('b');
  });
});

it('should attach a forwarded callback ref once across re-renders', () => {
  const ref = jest.fn();
  const { rerender } = render(<Search ref={ref} onSearch={jest.fn()} />);
  rerender(<Search ref={ref} onSearch={jest.fn()} placeholder="Search again" />);

  expect(ref).toHaveBeenCalledTimes(1);
  expect(ref).toHaveBeenCalledWith(screen.getByTestId('search-input'));
});
