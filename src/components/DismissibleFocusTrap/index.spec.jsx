import React from 'react';
import ReactDOM from 'react-dom';
import { render, screen, user, fireEvent, createEvent } from 'testing';
import FocusTrap from '.';

it('should trap focus and loop', async () => {
  render(
    <div>
      <button>test</button>
    </div>
  );

  screen.getAllByRole('button')[0].focus();

  const { unmount } = render(
    <FocusTrap>
      <button>test 1</button>
      <select>
        <option>test 1</option>
      </select>
      <textarea defaultValue="test 1"></textarea>
    </FocusTrap>
  );

  await user.tab();
  expect(screen.getByRole('combobox')).toHaveFocus();

  await user.tab();
  expect(screen.getByRole('textbox')).toHaveFocus();

  await user.tab();
  expect(screen.getAllByRole('button')[1]).toHaveFocus();

  unmount();
  expect(screen.getByRole('button')).toHaveFocus();
});

it('should trap focus even with one tabbable element', async () => {
  render(
    <FocusTrap>
      <button>test 1</button>
    </FocusTrap>
  );
  await user.tab();
  await user.tab();
  await user.tab({ shift: true });
  await user.tab({ shift: true });
  expect(screen.getByRole('button')).toHaveFocus();
});

it('should trap focus without looping', async () => {
  render(
    <FocusTrap loop={false}>
      <button>test 1</button>
      <button>test 2</button>
    </FocusTrap>
  );
  await user.tab();
  await user.tab();
  await user.tab();
  expect(screen.getAllByRole('button')[1]).toHaveFocus();
});

it('should not focus on mount when focusOnMount is false', async () => {
  render(
    <FocusTrap focusOnMount={false}>
      <button>test 1</button>
    </FocusTrap>
  );
  expect(screen.getByRole('button')).not.toHaveFocus();

  await user.tab();
  expect(screen.getByRole('button')).toHaveFocus();
});

it('should call callback props', async () => {
  const onTabExit = jest.fn();
  const onShiftTabExit = jest.fn();
  render(
    <FocusTrap onTabExit={onTabExit} onShiftTabExit={onShiftTabExit}>
      <button>test 1</button>
      <button>test 2</button>
    </FocusTrap>
  );

  await user.tab();
  await user.tab();
  expect(onTabExit).toHaveBeenCalledTimes(1);

  await user.tab({ shift: true });
  await user.tab({ shift: true });
  expect(onShiftTabExit).toHaveBeenCalledTimes(1);
});

it('should call onShiftTabExit without onTabExit', async () => {
  const onShiftTabExit = jest.fn();
  render(
    <FocusTrap onShiftTabExit={onShiftTabExit}>
      <button>test 1</button>
      <button>test 2</button>
    </FocusTrap>
  );

  await user.tab({ shift: true });
  expect(onShiftTabExit).toHaveBeenCalledTimes(1);
  expect(onShiftTabExit).toHaveBeenCalledWith(expect.objectContaining({ key: 'Tab' }), screen.getAllByRole('button'));
});

it('should loop on Shift+Tab when only onTabExit is given', async () => {
  const onTabExit = jest.fn();
  render(
    <FocusTrap onTabExit={onTabExit}>
      <button>test 1</button>
      <button>test 2</button>
    </FocusTrap>
  );

  await user.tab({ shift: true });
  expect(screen.getByText('test 2')).toHaveFocus();
  expect(onTabExit).not.toHaveBeenCalled();
});

it('should not close on escape if default was prevented', async () => {
  const onEscape = jest.fn();
  render(
    <FocusTrap onEscape={onEscape}>
      <button>test 1</button>
      <button>test 2</button>
    </FocusTrap>
  );

  await user.tab();
  await user.keyboard('[Escape]');
  expect(onEscape).toHaveBeenCalledTimes(1);

  await user.tab();
  const event = createEvent.keyDown(screen.getByTestId('focus-trap'), { key: 'Escape' });
  event.preventDefault();
  fireEvent(screen.getByTestId('focus-trap'), event);
  expect(onEscape).toHaveBeenCalledTimes(1);
});

it('should work with onClickOutside', async () => {
  const onClickOutside = jest.fn();
  render(
    <div data-testid="outer">
      <FocusTrap onClickOutside={onClickOutside}>
        <button>test 1</button>
        <button>test 2</button>
      </FocusTrap>
    </div>
  );

  await user.tab();
  await user.click(screen.getByTestId('outer'));
  expect(onClickOutside).toHaveBeenCalledTimes(1);

  await user.tab();
  fireEvent.click(screen.getAllByRole('button')[0]);
  expect(onClickOutside).toHaveBeenCalledTimes(1);
});

it('should let focus move to the element clicked outside, and keep it there on close', async () => {
  const Comp = () => {
    const [open, setOpen] = React.useState(true);
    return (
      <div>
        <input aria-label="outside" />
        {open && (
          <FocusTrap onClickOutside={() => setOpen(false)}>
            <button>test 1</button>
          </FocusTrap>
        )}
      </div>
    );
  };
  render(<Comp />);
  expect(screen.getByRole('button')).toHaveFocus();

  expect(fireEvent.mouseDown(screen.getByRole('textbox'))).toBe(true);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();

  await user.click(screen.getByRole('textbox'));
  expect(screen.getByRole('textbox')).toHaveFocus();
});

it('should not take back focus that moved outside before closing', () => {
  render(
    <>
      <button>trigger</button>
      <input aria-label="outside" />
    </>
  );
  screen.getByText('trigger').focus();

  const { unmount } = render(
    <FocusTrap>
      <button>test 1</button>
    </FocusTrap>
  );
  expect(screen.getByText('test 1')).toHaveFocus();

  screen.getByRole('textbox').focus();
  unmount();
  expect(screen.getByRole('textbox')).toHaveFocus();
});

it('should only call onClickOutside of the highest layer', async () => {
  const onLowerClickOutside = jest.fn();
  const onHigherClickOutside = jest.fn();
  render(
    <div data-testid="outer">
      <FocusTrap onClickOutside={onLowerClickOutside}>
        <button>lower</button>
      </FocusTrap>
      <FocusTrap onClickOutside={onHigherClickOutside}>
        <button>higher</button>
      </FocusTrap>
    </div>
  );

  await user.click(screen.getByTestId('outer'));
  expect(onHigherClickOutside).toHaveBeenCalledTimes(1);
  expect(onLowerClickOutside).not.toHaveBeenCalled();
});

it('should not close onClickOutside if default was prevented or target is inside container', () => {
  const onClickOutside = jest.fn();
  render(
    <div data-testid="outer">
      <FocusTrap onClickOutside={onClickOutside}>
        <div data-testid="inner" />
        <button>test 1</button>
        <button>test 2</button>
      </FocusTrap>
    </div>
  );

  fireEvent.mouseDown(screen.getByTestId('inner'));
  expect(onClickOutside).toHaveBeenCalledTimes(0);

  const event = createEvent.mouseDown(screen.getByTestId('outer'));
  event.preventDefault();
  fireEvent(screen.getByTestId('outer'), event);
  expect(onClickOutside).toHaveBeenCalledTimes(0);
});

it('should ignore non-focusable elements', async () => {
  render(
    <FocusTrap focusOnMount={false}>
      <div>test 1</div>
    </FocusTrap>
  );

  await user.tab();
  await user.tab();
  expect(document.body).toHaveFocus();
});

it('should keep focus in a trap that opens as another closes, and restore it along the chain', async () => {
  const Comp = () => {
    const [modalOpen, setModalOpen] = React.useState(false);
    const [menuOpen, setMenuOpen] = React.useState(false);

    return (
      <div>
        <button onClick={() => setMenuOpen(true)}>Open menu</button>
        {menuOpen && (
          <FocusTrap>
            <button
              onClick={() => {
                setMenuOpen(false);
                setModalOpen(true);
              }}
            >
              Open modal
            </button>
          </FocusTrap>
        )}

        {modalOpen && (
          <FocusTrap onEscape={() => setModalOpen(false)}>
            <button>test</button>
          </FocusTrap>
        )}
      </div>
    );
  };

  render(<Comp />);

  await user.tab();
  expect(screen.getByText('Open menu')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(screen.getByText('Open modal')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(screen.getByText('test')).toHaveFocus();

  await user.keyboard('[Escape]');
  expect(screen.getByText('Open menu')).toHaveFocus();
});

it('should restore focus when nested traps close together', async () => {
  const Comp = () => {
    const [open, setOpen] = React.useState(false);
    const [nestedOpen, setNestedOpen] = React.useState(false);

    return (
      <div>
        <button onClick={() => setOpen(true)}>Open</button>
        {open && (
          <FocusTrap>
            <button onClick={() => setNestedOpen(true)}>Open nested</button>
            {nestedOpen && (
              <FocusTrap>
                <button onClick={() => setOpen(false)}>Done</button>
              </FocusTrap>
            )}
          </FocusTrap>
        )}
      </div>
    );
  };

  render(<Comp />);

  await user.tab();
  await user.keyboard('[Enter]');
  await user.keyboard('[Enter]');
  expect(screen.getByText('Done')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(screen.getByText('Open')).toHaveFocus();
});

it('should not restore focus when a lower layer closes under an open higher layer', () => {
  render(<button>trigger</button>);
  screen.getByText('trigger').focus();

  const { unmount: unmountLower } = render(
    <FocusTrap>
      <button>lower</button>
    </FocusTrap>
  );
  render(
    <FocusTrap>
      <button>higher</button>
    </FocusTrap>
  );
  expect(screen.getByText('higher')).toHaveFocus();

  screen.getByText('higher').blur();
  unmountLower();
  expect(document.body).toHaveFocus();
});

it('should not move focus when disabled while open', () => {
  render(<button>trigger</button>);
  screen.getByText('trigger').focus();

  const { rerender } = render(
    <FocusTrap>
      <button>test 1</button>
    </FocusTrap>
  );
  expect(screen.getByText('test 1')).toHaveFocus();

  rerender(
    <FocusTrap disabled>
      <button>test 1</button>
    </FocusTrap>
  );
  expect(screen.getByText('test 1')).toHaveFocus();

  rerender(
    <FocusTrap>
      <button>test 1</button>
    </FocusTrap>
  );
  screen.getByText('test 1').blur();
  rerender(
    <FocusTrap disabled>
      <button>test 1</button>
    </FocusTrap>
  );
  expect(document.body).toHaveFocus();
});

it('should keep focus inside and restore it on unmount in StrictMode', () => {
  render(<button>trigger</button>);
  screen.getByText('trigger').focus();

  const { unmount } = render(
    <React.StrictMode>
      <FocusTrap>
        <button>test 1</button>
      </FocusTrap>
    </React.StrictMode>
  );
  expect(screen.getByText('test 1')).toHaveFocus();

  unmount();
  expect(screen.getByText('trigger')).toHaveFocus();
});

it('should do nothing when disabled', async () => {
  render(
    <div data-testid="outer">
      <FocusTrap disabled>
        <button>test 1</button>
      </FocusTrap>
    </div>
  );
  expect(screen.getByRole('button')).not.toHaveFocus();

  await user.tab();
  await user.tab();
  await user.keyboard('[Escape]');
  await user.click(screen.getByTestId('outer'));
  expect(document.body).toHaveFocus();
});

it('should be nestable', async () => {
  const Comp = () => {
    const [open1, setOpen1] = React.useState(false);
    const [open2, setOpen2] = React.useState(false);

    return (
      <div>
        <button onClick={() => setOpen1(true)}>test 3</button>

        {open1 && (
          <FocusTrap onEscape={() => setOpen1(false)}>
            <button onClick={() => setOpen2(true)}>test 1</button>
            {open2 && (
              <FocusTrap onEscape={() => setOpen2(false)}>
                <button>test 2</button>
              </FocusTrap>
            )}
          </FocusTrap>
        )}
      </div>
    );
  };

  render(<Comp />);

  await user.tab();
  await user.keyboard('[Enter]');
  expect(screen.getByText('test 1')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(screen.getByText('test 2')).toHaveFocus();

  await user.keyboard('[Escape]');
  expect(screen.getByText('test 1')).toHaveFocus();
});

it('should keep focus and Tab inside a nested trap that mounts with its parent', async () => {
  render(
    <FocusTrap>
      <button>outer</button>
      <FocusTrap>
        <button>inner</button>
      </FocusTrap>
    </FocusTrap>
  );

  expect(screen.getByText('inner')).toHaveFocus();
  await user.tab();
  expect(screen.getByText('inner')).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getByText('inner')).toHaveFocus();
});

it('should pass extra props to the container and call its onKeyDown before trapping Tab', async () => {
  const onKeyDown = jest.fn();
  render(
    <FocusTrap className="test-class" data-testid="custom-id" onKeyDown={onKeyDown}>
      <button>test 1</button>
      <button>test 2</button>
    </FocusTrap>
  );

  expect(screen.getByTestId('focus-trap')).toHaveClass('test-class');
  await user.tab();
  await user.tab();
  expect(screen.getByText('test 1')).toHaveFocus();
  expect(onKeyDown).toHaveBeenCalledTimes(2);

  onKeyDown.mockImplementation((event) => event.preventDefault());
  await user.tab({ shift: true });
  expect(screen.getByText('test 1')).toHaveFocus();
});

it('should leave focus that is already inside alone on mount, and restore it on unmount', () => {
  render(<button>trigger</button>);
  screen.getByText('trigger').focus();

  const { unmount } = render(
    <FocusTrap>
      <button>test 1</button>
      <input aria-label="name" ref={(el) => el?.focus()} />
    </FocusTrap>
  );
  expect(screen.getByRole('textbox')).toHaveFocus();

  unmount();
  expect(screen.getByText('trigger')).toHaveFocus();
});

it('should move focus to the layer below when the restore target is outside it', async () => {
  const Portal = ({ children }) => ReactDOM.createPortal(children, document.body);
  const Comp = () => {
    const [innerOpen, setInnerOpen] = React.useState(true);
    return (
      <FocusTrap>
        <button>outer</button>
        {innerOpen && (
          <Portal>
            <FocusTrap>
              <button onClick={() => setInnerOpen(false)}>close inner</button>
            </FocusTrap>
          </Portal>
        )}
      </FocusTrap>
    );
  };
  render(<button>trigger</button>);
  screen.getByText('trigger').focus();

  render(<Comp />);
  expect(screen.getByText('close inner')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(screen.getByText('outer')).toHaveFocus();
});

it('should bring focus back in when Tab is pressed after focus was lost to the page', async () => {
  render(
    <>
      <button>before</button>
      <FocusTrap>
        <button>first</button>
        <button>last</button>
      </FocusTrap>
      <button>after</button>
    </>
  );

  screen.getByText('first').blur();
  await user.tab();
  expect(screen.getByText('first')).toHaveFocus();

  screen.getByText('first').blur();
  await user.tab({ shift: true });
  expect(screen.getByText('last')).toHaveFocus();
});

it('should only let the topmost trap catch Tab from the page, and stop once the traps close', async () => {
  render(<button>page</button>);
  const { unmount: unmountLower } = render(
    <FocusTrap>
      <button>lower</button>
    </FocusTrap>
  );
  const { unmount: unmountHigher } = render(
    <FocusTrap>
      <button>higher</button>
    </FocusTrap>
  );

  screen.getByText('higher').blur();
  await user.tab();
  expect(screen.getByText('higher')).toHaveFocus();

  unmountHigher();
  unmountLower();
  await user.tab();
  expect(screen.getByText('page')).toHaveFocus();
});

it('should let later window listeners see Escape', async () => {
  const onEscape = jest.fn();
  const onWindowKeyDown = jest.fn();
  render(
    <FocusTrap onEscape={onEscape}>
      <button>test 1</button>
    </FocusTrap>
  );

  window.addEventListener('keydown', onWindowKeyDown);
  await user.keyboard('[Escape]');
  window.removeEventListener('keydown', onWindowKeyDown);

  expect(onEscape).toHaveBeenCalledTimes(1);
  expect(onWindowKeyDown).toHaveBeenCalledWith(expect.objectContaining({ key: 'Escape', defaultPrevented: true }));
});

it('should leave Escape unhandled without onEscape', async () => {
  const onWindowKeyDown = jest.fn();
  render(
    <FocusTrap>
      <button>test 1</button>
    </FocusTrap>
  );

  window.addEventListener('keydown', onWindowKeyDown);
  await user.keyboard('[Escape]');
  window.removeEventListener('keydown', onWindowKeyDown);

  expect(onWindowKeyDown).toHaveBeenCalledWith(expect.objectContaining({ key: 'Escape', defaultPrevented: false }));
});

it('should leave Escape to a document listener that handles it', async () => {
  const onEscape = jest.fn();
  const claimEscape = (event) => event.preventDefault();
  render(
    <FocusTrap onEscape={onEscape}>
      <button>test 1</button>
    </FocusTrap>
  );

  document.addEventListener('keydown', claimEscape);
  await user.keyboard('[Escape]');
  document.removeEventListener('keydown', claimEscape);

  expect(onEscape).not.toHaveBeenCalled();
});

it('should not pass an Escape handled by a nested trap on to its parent', async () => {
  const onOuterEscape = jest.fn();
  const Comp = () => {
    const [innerOpen, setInnerOpen] = React.useState(true);
    return (
      <FocusTrap onEscape={onOuterEscape}>
        <button>outer</button>
        {innerOpen && (
          <FocusTrap onEscape={() => ReactDOM.flushSync(() => setInnerOpen(false))}>
            <button>inner</button>
          </FocusTrap>
        )}
      </FocusTrap>
    );
  };
  render(<Comp />);

  await user.keyboard('[Escape]');
  expect(screen.queryByText('inner')).not.toBeInTheDocument();
  expect(onOuterEscape).not.toHaveBeenCalled();

  await user.keyboard('[Escape]');
  expect(onOuterEscape).toHaveBeenCalledTimes(1);
});
