import React from 'react';
import _ from 'lodash';
import ReactDOM from 'react-dom';
import { render, screen, waitFor, user, fireEvent, act } from 'testing';
import Select from '../Select';
import Popover from '.';
import { renderArrowStyles } from './Popper';

describe('<Popover />', () => {
  describe('onClick()', () => {
    it('should trigger popover open', async () => {
      render(
        <Popover id="popover-example" theme="dark" popoverContent={<div />} triggers={['click']}>
          Test message
        </Popover>
      );
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not toggle when a child stops the click from propagating', async () => {
      render(
        <Popover popoverContent={<div />} triggers="click">
          <button onClick={(event) => event.stopPropagation()}>Inner</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Inner' }));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should stay open on a click outside without isMenu, and let the clicked element take focus', async () => {
      render(
        <>
          <input aria-label="Outside" />
          <Popover triggers="click" popoverContent={<button>Item</button>}>
            <button>Trigger</button>
          </Popover>
        </>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      await user.click(screen.getByRole('textbox', { name: 'Outside' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
      expect(screen.getByRole('textbox', { name: 'Outside' })).toHaveFocus();
    });
  });

  describe('onMouseOver() and onMouseOut()', () => {
    it('should trigger popover open or close', async () => {
      render(
        <Popover id="popover-example" theme="dark" popoverContent={<div />} triggers="hover">
          Test message
        </Popover>
      );

      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.hover(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.unhover(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should open on mouseover and close on mouseout', () => {
      render(
        <Popover popoverContent={<div />}>
          <span>Test message</span>
        </Popover>
      );

      fireEvent.mouseOver(screen.getByText('Test message'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      fireEvent.mouseOut(screen.getByTestId('popover-element'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should stay open when the pointer moves onto a child of the trigger', async () => {
      render(
        <Popover popoverContent={<div />}>
          <span>Test message</span>
        </Popover>
      );

      fireEvent.mouseOver(screen.getByTestId('popover-element'));
      fireEvent.mouseOut(screen.getByTestId('popover-element'), { relatedTarget: screen.getByText('Test message') });
      expect(await screen.findByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should stay open while the pointer is over a portalled child of the trigger, and close once it leaves', () => {
      const PortalledChild = () => ReactDOM.createPortal(<span>Portalled</span>, document.body);
      render(
        <Popover popoverContent={<div />}>
          <span>Test message</span>
          <PortalledChild />
        </Popover>
      );

      fireEvent.mouseOver(screen.getByText('Test message'));
      fireEvent.mouseOut(screen.getByText('Test message'), { relatedTarget: screen.getByText('Portalled') });
      fireEvent.mouseOver(screen.getByText('Portalled'), { relatedTarget: screen.getByText('Test message') });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      fireEvent.mouseOut(screen.getByText('Portalled'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });
  });

  describe('onFocus() and onBlur()', () => {
    it('should trigger popover open or close', async () => {
      render(
        <Popover id="popover-example" theme="dark" popoverContent={<div />} triggers={['focus']}>
          Test message
        </Popover>
      );

      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await waitFor(() => {
        screen.getByTestId('popover-element').focus();
        expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
      });
      expect(screen.getByTestId('popover-element')).toHaveFocus();

      await waitFor(() => {
        screen.getByTestId('popover-element').blur();
        expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      });
      expect(screen.getByTestId('popover-element')).not.toHaveFocus();
    });

    it('should close on Escape while focus stays on the trigger', async () => {
      render(
        <Popover popoverContent={<div />} triggers={['focus']}>
          <button type="button">Trigger</button>
        </Popover>
      );

      await user.tab();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();
    });

    it('should stay open on keys other than Escape', async () => {
      render(
        <Popover popoverContent={<div />} triggers={['focus']}>
          <button type="button">Trigger</button>
        </Popover>
      );

      await user.tab();
      await user.keyboard('[ArrowDown]a');
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });
  });

  describe('Escape', () => {
    it('should close a hover popover on Escape', async () => {
      render(
        <Popover popoverContent={<div />} triggers="hover">
          Test message
        </Popover>
      );

      await user.hover(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should mark the Escape it handles so outer layers ignore it', async () => {
      const seen = [];
      const onWindowKeyDown = (event) => seen.push(event.defaultPrevented);
      window.addEventListener('keydown', onWindowKeyDown);
      render(
        <Popover popoverContent={<div />} triggers="hover">
          Test message
        </Popover>
      );

      await user.keyboard('[Escape]');
      await user.hover(screen.getByTestId('popover-element'));
      await user.keyboard('[Escape]');
      window.removeEventListener('keydown', onWindowKeyDown);

      expect(seen).toEqual([false, true]);
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should close a click popover on Escape and open it again on the next click', async () => {
      render(
        <Popover popoverContent={<div />} triggers="click">
          Test message
        </Popover>
      );

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should keep a hover popover open on keys other than Escape', async () => {
      render(
        <Popover popoverContent={<div />} triggers="hover">
          Test message
        </Popover>
      );

      await user.hover(screen.getByTestId('popover-element'));
      await user.keyboard('[ArrowDown]a');
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should listen for keydown on the document only while open', async () => {
      const addEventListener = jest.spyOn(document, 'addEventListener');
      const removeEventListener = jest.spyOn(document, 'removeEventListener');
      const keydownCalls = (spy) => _.filter(spy.mock.calls, ([type]) => type === 'keydown');

      const view = render(<Popover popoverContent={<div />}>Test message</Popover>);
      expect(keydownCalls(addEventListener)).toHaveLength(0);

      await user.hover(screen.getByTestId('popover-element'));
      expect(keydownCalls(addEventListener)).toHaveLength(1);
      expect(keydownCalls(removeEventListener)).toHaveLength(0);

      await user.unhover(screen.getByTestId('popover-element'));
      expect(keydownCalls(removeEventListener)).toEqual(keydownCalls(addEventListener));

      await user.hover(screen.getByTestId('popover-element'));
      view.unmount();
      expect(keydownCalls(addEventListener)).toHaveLength(2);
      expect(keydownCalls(removeEventListener)).toEqual(keydownCalls(addEventListener));
    });

    it('should ignore Escape when triggers are disabled', async () => {
      render(
        <Popover popoverContent={<div />} triggers="disabled" isOpen>
          Test message
        </Popover>
      );

      await user.keyboard('[Escape]');
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should close only the most recently opened popover on Escape', async () => {
      render(
        <Popover
          dts="outer-popover"
          triggers="click"
          popoverContent={
            <Popover dts="inner-popover" popoverContent={<div />}>
              Inner trigger
            </Popover>
          }
        >
          Outer trigger
        </Popover>
      );

      await user.click(screen.getByText('Outer trigger'));
      await user.hover(screen.getByText('Inner trigger'));
      expect(screen.getByDts('inner-popover')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByDts('inner-popover')).not.toBeInTheDocument();
      expect(screen.getByDts('outer-popover')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByDts('outer-popover')).not.toBeInTheDocument();
    });

    it('should leave Escape to a menu opened inside it', async () => {
      render(
        <Popover
          dts="outer-popover"
          triggers="click"
          popoverContent={
            <Popover dts="inner-menu" triggers="click" isMenu popoverContent={<button type="button">Item</button>}>
              <button type="button">Menu</button>
            </Popover>
          }
        >
          Outer trigger
        </Popover>
      );

      await user.click(screen.getByText('Outer trigger'));
      await user.click(screen.getByRole('button', { name: 'Menu' }));
      expect(screen.getByDts('inner-menu')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByDts('inner-menu')).not.toBeInTheDocument();
      expect(screen.getByDts('outer-popover')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByDts('outer-popover')).not.toBeInTheDocument();
    });

    it('should stay open when a widget inside it handles Escape', async () => {
      render(
        <Popover
          triggers="click"
          popoverContent={<Select aria-label="Country" options={[{ value: 'au', label: 'Australia' }]} />}
        >
          Test message
        </Popover>
      );

      await user.click(screen.getByTestId('popover-element'));
      await user.click(screen.getByRole('combobox', { name: 'Country' }));
      expect(screen.getByRole('option', { name: 'Australia' })).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByRole('option', { name: 'Australia' })).not.toBeInTheDocument();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should return focus to the trigger when Escape closes a popover with focus inside it', async () => {
      render(
        <Popover triggers="click" popoverContent={<input aria-label="Name" />}>
          <button type="button">Trigger</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      await user.click(screen.getByRole('textbox', { name: 'Name' }));
      expect(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();
    });

    it('should return focus to the first enabled control in the trigger, skipping disabled and hidden ones', async () => {
      render(
        <Popover triggers="click" popoverContent={<input aria-label="Name" />}>
          <span>
            <input type="hidden" name="token" />
            <button type="button" disabled>
              Disabled
            </button>
            <button type="button">Trigger</button>
          </span>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      await user.click(screen.getByRole('textbox', { name: 'Name' }));

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();
    });

    it('should return focus to a focusable trigger wrapper when it has no focusable children', async () => {
      render(
        <Popover triggers="focus" popoverContent={<input aria-label="Name" />} isOpen>
          Trigger
        </Popover>
      );

      await user.click(screen.getByRole('textbox', { name: 'Name' }));
      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByTestId('popover-element')).toHaveFocus();
    });

    it('should keep focus on the trigger when Escape closes a click popover', async () => {
      render(
        <Popover triggers="click" popoverContent={<input aria-label="Name" />}>
          <button type="button">Trigger</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();
    });

    it('should not move focus from elsewhere on the page when Escape closes a popover', async () => {
      render(
        <>
          <Popover triggers="click" popoverContent={<input aria-label="Name" />}>
            <button type="button">Trigger</button>
          </Popover>
          <button type="button">Elsewhere</button>
        </>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      await user.click(screen.getByRole('button', { name: 'Elsewhere' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus();
    });

    it('should not focus the trigger when Escape closes a hover popover', async () => {
      render(
        <Popover popoverContent={<div />} triggers="hover">
          <button type="button">Trigger</button>
        </Popover>
      );

      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(document.body).toHaveFocus();
    });
  });

  describe('isOpen', () => {
    it('should render the isOpen value in the same commit that changes it', () => {
      const committed = [];
      const Probe = ({ isOpen }) => {
        React.useLayoutEffect(() => {
          committed.push(!_.isNull(screen.queryByTestId('popover-wrapper')));
        });

        return (
          <Popover popoverContent={<div />} isOpen={isOpen}>
            Test message
          </Popover>
        );
      };

      const view = render(<Probe isOpen={false} />);
      view.rerender(<Probe isOpen />);
      view.rerender(<Probe isOpen={false} />);
      expect(committed).toEqual([false, true, false]);
    });

    it('should keep a trigger change until isOpen changes again', async () => {
      const view = render(
        <Popover popoverContent={<div />} isOpen>
          Test message
        </Popover>
      );
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.hover(screen.getByTestId('popover-element'));
      await user.unhover(screen.getByTestId('popover-element'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      view.rerender(
        <Popover popoverContent={<div />} theme="dark" isOpen>
          Test message
        </Popover>
      );
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      view.rerender(
        <Popover popoverContent={<div />} isOpen={false}>
          Test message
        </Popover>
      );
      view.rerender(
        <Popover popoverContent={<div />} isOpen>
          Test message
        </Popover>
      );
      expect(await screen.findByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should close a popover opened through isOpen on Escape when triggers are active', async () => {
      render(
        <Popover popoverContent={<div />} isOpen>
          Test message
        </Popover>
      );

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should follow isOpen alone when triggers are disabled', async () => {
      const view = render(
        <Popover popoverContent={<div />} triggers="disabled" isOpen={false}>
          Test message
        </Popover>
      );

      await user.hover(screen.getByTestId('popover-element'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      view.rerender(
        <Popover popoverContent={<div />} triggers="disabled" isOpen>
          Test message
        </Popover>
      );
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.unhover(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      view.rerender(
        <Popover popoverContent={<div />} triggers="disabled" isOpen={false}>
          Test message
        </Popover>
      );
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });
  });

  describe('delays', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should open after delayShow and close after delayHide on hover', () => {
      render(
        <Popover delayShow={100} delayHide={200} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      act(() => {
        jest.advanceTimersByTime(99);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      fireEvent.mouseLeave(screen.getByTestId('popover-element'));
      act(() => {
        jest.advanceTimersByTime(199);
      });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not open when the trigger is left before delayShow', () => {
      render(
        <Popover delayShow={100} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      fireEvent.mouseLeave(screen.getByTestId('popover-element'));
      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not delay the click trigger', () => {
      render(
        <Popover triggers="click" delayShow={100} delayHide={100} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      fireEvent.click(screen.getByTestId('popover-element'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not open when the hover trigger is removed before delayShow', () => {
      const view = render(
        <Popover delayShow={100} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      view.rerender(
        <Popover delayShow={100} triggers="disabled" popoverContent={<div />}>
          Test message
        </Popover>
      );
      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not call onOpenChange once unmounted with a pending delay', () => {
      const onOpenChange = jest.fn();
      const view = render(
        <Popover delayShow={100} onOpenChange={onOpenChange} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      view.unmount();
      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('should keep hoverable content open while it is hovered, and close it after delayHide once left', () => {
      render(
        <Popover contentHoverable delayHide={500} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      fireEvent.mouseLeave(screen.getByTestId('popover-element'));
      fireEvent.mouseEnter(screen.getByTestId('popover-wrapper'));
      act(() => {
        jest.advanceTimersByTime(600);
      });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      fireEvent.mouseLeave(screen.getByTestId('popover-wrapper'));
      act(() => {
        jest.advanceTimersByTime(250);
      });
      fireEvent.mouseEnter(screen.getByTestId('popover-wrapper'));
      fireEvent.mouseLeave(screen.getByTestId('popover-wrapper'));
      act(() => {
        jest.advanceTimersByTime(499);
      });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should keep hoverable content open when the pointer moves onto its children', async () => {
      render(
        <Popover contentHoverable delayHide={200} popoverContent={<button>Item</button>}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      fireEvent.mouseLeave(screen.getByTestId('popover-element'));
      fireEvent.mouseEnter(screen.getByTestId('popover-wrapper'));
      fireEvent.mouseOut(screen.getByTestId('popover-wrapper'), {
        relatedTarget: screen.getByRole('button', { name: 'Item' }),
      });
      await act(async () => {
        jest.advanceTimersByTime(200);
      });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should keep hoverable content open while a popover nested in it is hovered, and close both once left', async () => {
      render(
        <Popover
          contentHoverable
          delayHide={200}
          popoverContent={
            <Popover contentHoverable delayHide={200} popoverContent={<button>Nested item</button>}>
              Nested trigger
            </Popover>
          }
        >
          Test message
        </Popover>
      );

      fireEvent.mouseOver(screen.getByText('Test message'));
      fireEvent.mouseOut(screen.getByText('Test message'), { relatedTarget: screen.getByText('Nested trigger') });
      fireEvent.mouseOver(screen.getByText('Nested trigger'), { relatedTarget: screen.getByText('Test message') });
      fireEvent.mouseOut(screen.getByText('Nested trigger'), {
        relatedTarget: screen.getByRole('button', { name: 'Nested item' }),
      });
      fireEvent.mouseOver(screen.getByRole('button', { name: 'Nested item' }), {
        relatedTarget: screen.getByText('Nested trigger'),
      });
      await act(async () => {
        jest.advanceTimersByTime(200);
      });
      expect(screen.getAllByTestId('popover-wrapper')).toHaveLength(2);

      fireEvent.mouseOut(screen.getByRole('button', { name: 'Nested item' }));
      await act(async () => {
        jest.advanceTimersByTime(200);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not keep the content open when it is hovered without contentHoverable', () => {
      render(
        <Popover delayHide={500} popoverContent={<div />}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      fireEvent.mouseLeave(screen.getByTestId('popover-element'));
      fireEvent.mouseEnter(screen.getByTestId('popover-wrapper'));
      act(() => {
        jest.advanceTimersByTime(500);
      });
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not move focus into a hover-opened menu when its content is re-entered before delayHide', async () => {
      render(
        <Popover isMenu contentHoverable delayHide={200} triggers="hover" popoverContent={<button>Item</button>}>
          Test message
        </Popover>
      );

      fireEvent.mouseEnter(screen.getByTestId('popover-element'));
      fireEvent.mouseLeave(screen.getByTestId('popover-element'));
      fireEvent.mouseEnter(screen.getByTestId('popover-wrapper'));
      await act(async () => {
        jest.advanceTimersByTime(200);
      });
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Item' })).not.toHaveFocus();
    });
  });

  describe('hover region', () => {
    it('should bridge the gap to the content when the content is hoverable', async () => {
      render(
        <Popover contentHoverable isOpen popoverContent={<div />}>
          Test message
        </Popover>
      );

      expect(
        (await screen.findByTestId('popover-wrapper')).querySelector('.aui--popover-hover-region')
      ).toBeInTheDocument();
    });

    it('should not render without the hover trigger', async () => {
      render(
        <Popover contentHoverable triggers="click" isOpen popoverContent={<div />}>
          Test message
        </Popover>
      );

      expect((await screen.findByTestId('popover-wrapper')).querySelector('.aui--popover-hover-region')).toBeNull();
    });
  });

  it('should keep a tooltip open after a touch tap', async () => {
    render(
      <Popover popoverContent={<div />} triggers="hover">
        Test message
      </Popover>
    );
    const trigger = screen.getByTestId('popover-element');

    fireEvent.pointerOver(trigger, { pointerType: 'touch' });
    fireEvent.pointerEnter(trigger, { pointerType: 'touch' });
    fireEvent.pointerDown(trigger, { pointerType: 'touch' });
    fireEvent.pointerUp(trigger, { pointerType: 'touch' });
    fireEvent.pointerOut(trigger, { pointerType: 'touch' });
    fireEvent.pointerLeave(trigger, { pointerType: 'touch' });
    fireEvent.mouseOver(trigger);
    fireEvent.mouseEnter(trigger);
    fireEvent.click(trigger);

    expect(await screen.findByTestId('popover-wrapper')).toBeInTheDocument();
  });

  it('should not open on focus or change the tab order by default', async () => {
    render(
      <Popover popoverContent={<div />}>
        <button type="button">Test message</button>
      </Popover>
    );

    expect(screen.getByTestId('popover-element')).not.toHaveAttribute('tabindex');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Test message' })).toHaveFocus();
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
  });

  it('should pass the popover element to popperRef', async () => {
    const popperRef = jest.fn();
    render(
      <Popover popoverContent={<div />} popperRef={popperRef} isOpen>
        Test message
      </Popover>
    );

    expect(popperRef).toHaveBeenCalledWith(await screen.findByTestId('popover-wrapper'));
  });

  describe('onOpenChange', () => {
    it('should be called with the open state and the event once per change', async () => {
      const onOpenChange = jest.fn();
      render(
        <Popover onOpenChange={onOpenChange} popoverContent={<div />} triggers={['hover', 'focus']}>
          <button type="button">Test message</button>
        </Popover>
      );

      await user.hover(screen.getByRole('button', { name: 'Test message' }));
      await user.click(screen.getByRole('button', { name: 'Test message' }));
      expect(onOpenChange).toHaveBeenCalledTimes(1);
      expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ type: 'mouseover' }));
      expect(onOpenChange.mock.calls[0][1]).toBeInstanceOf(MouseEvent);

      await user.unhover(screen.getByRole('button', { name: 'Test message' }));
      expect(onOpenChange).toHaveBeenCalledTimes(2);
      expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.objectContaining({ type: 'mouseout' }));
    });

    it('should not be called when isOpen changes', async () => {
      const onOpenChange = jest.fn();
      const view = render(
        <Popover onOpenChange={onOpenChange} isOpen={false} popoverContent={<div />}>
          Test message
        </Popover>
      );

      view.rerender(
        <Popover onOpenChange={onOpenChange} isOpen popoverContent={<div />}>
          Test message
        </Popover>
      );
      expect(await screen.findByTestId('popover-wrapper')).toBeInTheDocument();

      view.rerender(
        <Popover onOpenChange={onOpenChange} isOpen={false} popoverContent={<div />}>
          Test message
        </Popover>
      );
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('should follow isOpen without the hover delay', async () => {
      const view = render(
        <Popover delayShow={5000} isOpen={false} popoverContent={<div />}>
          Test message
        </Popover>
      );

      view.rerender(
        <Popover delayShow={5000} isOpen popoverContent={<div />}>
          Test message
        </Popover>
      );
      expect(await screen.findByTestId('popover-wrapper')).toBeInTheDocument();
    });
  });

  describe('isMenu', () => {
    it('should focus the first item when opened by click, and give focus back on Escape', async () => {
      render(
        <Popover isMenu triggers="click" delayHide={500} popoverContent={<button>Item</button>}>
          <button>Trigger</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByRole('button', { name: 'Item' })).toHaveFocus();

      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();
    });

    it('should trap Tab inside the menu', async () => {
      render(
        <Popover
          isMenu
          triggers="click"
          popoverContent={
            <>
              <button>Item 1</button>
              <button>Item 2</button>
            </>
          }
        >
          <button>Trigger</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      await user.tab();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Item 1' })).toHaveFocus();
    });

    it('should close when its trigger is clicked again', async () => {
      const onClickOutside = jest.fn();
      render(
        <Popover isMenu triggers="click" onClickOutside={onClickOutside} popoverContent={<button>Item</button>}>
          <button>Trigger</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(onClickOutside).not.toHaveBeenCalled();
    });

    it('should close on a click outside and call onClickOutside', async () => {
      const onClickOutside = jest.fn();
      render(
        <div data-testid="outside">
          <Popover isMenu triggers="click" onClickOutside={onClickOutside} popoverContent={<div />}>
            Test message
          </Popover>
        </div>
      );

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.click(screen.getByTestId('outside'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(onClickOutside).toHaveBeenCalledTimes(1);
    });

    it('should move focus to the clicked element on a click outside, or to the body if it is not focusable', async () => {
      render(
        <>
          <input aria-label="Outside" />
          <div data-testid="not-focusable" />
          <Popover isMenu triggers="click" popoverContent={<button>Item</button>}>
            <button>Trigger</button>
          </Popover>
        </>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByRole('button', { name: 'Item' })).toHaveFocus();
      await user.click(screen.getByRole('textbox', { name: 'Outside' }));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(screen.getByRole('textbox', { name: 'Outside' })).toHaveFocus();

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByRole('button', { name: 'Item' })).toHaveFocus();
      await user.click(screen.getByTestId('not-focusable'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
      expect(document.body).toHaveFocus();
    });

    it('should stay open, and let the clicked element take focus, when onClickOutside returns false', async () => {
      render(
        <>
          <input aria-label="Outside" />
          <Popover isMenu triggers="click" onClickOutside={() => false} popoverContent={<button>Item</button>}>
            Test message
          </Popover>
        </>
      );

      await user.click(screen.getByTestId('popover-element'));
      await user.click(screen.getByRole('textbox', { name: 'Outside' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
      expect(screen.getByRole('textbox', { name: 'Outside' })).toHaveFocus();
    });

    it('should wrap render function content', async () => {
      const popoverContent = jest.fn(() => <button>Item</button>);
      render(
        <Popover isMenu triggers="click" popoverContent={popoverContent}>
          Test message
        </Popover>
      );

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('focus-trap')).toContainElement(screen.getByRole('button', { name: 'Item' }));
      expect(popoverContent).toHaveBeenCalledWith({ update: expect.any(Function) });
    });

    it('should leave focus alone when opened on hover, and still close on Escape and a click outside', async () => {
      render(
        <div data-testid="outside">
          <Popover isMenu triggers="hover" popoverContent={<button>Item</button>}>
            <button>Trigger</button>
          </Popover>
        </div>
      );

      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByRole('button', { name: 'Item' })).not.toHaveFocus();
      await user.keyboard('[Escape]');
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.unhover(screen.getByRole('button', { name: 'Trigger' }));
      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      await user.click(screen.getByTestId('outside'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should open a hover menu from the keyboard and focus its first item', async () => {
      render(
        <Popover isMenu triggers="hover" popoverContent={<button>Item</button>}>
          <button>Trigger</button>
        </Popover>
      );

      await user.tab();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.keyboard('[Enter]');
      expect(screen.getByRole('button', { name: 'Item' })).toHaveFocus();
    });

    it('should not open on focus', async () => {
      render(
        <Popover isMenu triggers={['hover', 'focus']} popoverContent={<button>Item</button>}>
          <button>Trigger</button>
        </Popover>
      );

      await user.tab();
      expect(screen.getByRole('button', { name: 'Trigger' })).toHaveFocus();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should keep a hover-opened menu open when its trigger is clicked', async () => {
      render(
        <Popover isMenu triggers="hover" popoverContent={<button>Item</button>}>
          <button>Trigger</button>
        </Popover>
      );

      await user.click(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Item' })).not.toHaveFocus();
    });
  });

  describe('triggerRef and anchorRef', () => {
    const Example = ({ withAnchor = false }) => {
      const triggerRef = React.useRef(null);
      const anchorRef = React.useRef(null);

      return (
        <>
          <button ref={triggerRef}>Trigger</button>
          <div ref={anchorRef} data-testid="anchor" />
          <Popover
            triggerRef={triggerRef}
            anchorRef={withAnchor ? anchorRef : undefined}
            placement="bottom"
            popoverContent={<div />}
          />
        </>
      );
    };

    it('should listen for the triggers on the triggerRef element', async () => {
      render(<Example />);

      expect(screen.queryByTestId('popover-element')).not.toBeInTheDocument();
      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.unhover(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not rebind the triggerRef listeners when it re-renders', () => {
      const view = render(<Example />);
      const addEventListener = jest.spyOn(screen.getByRole('button', { name: 'Trigger' }), 'addEventListener');

      view.rerender(<Example />);
      expect(addEventListener).not.toHaveBeenCalled();
    });

    it('should listen on a triggerRef element that mounts after the popover', async () => {
      const LateTrigger = () => {
        const triggerRef = React.useRef(null);
        const [hasTrigger, setHasTrigger] = React.useState(false);

        return (
          <>
            <button onClick={() => setHasTrigger(true)}>Show trigger</button>
            {hasTrigger && <button ref={triggerRef}>Trigger</button>}
            <Popover triggerRef={triggerRef} popoverContent={<div />} />
          </>
        );
      };
      render(<LateTrigger />);

      await user.click(screen.getByRole('button', { name: 'Show trigger' }));
      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should open from the trigger while positioned against the anchor', async () => {
      render(<Example withAnchor />);
      jest
        .spyOn(screen.getByTestId('anchor'), 'getBoundingClientRect')
        .mockReturnValue({ top: 100, left: 200, right: 250, bottom: 120, width: 50, height: 20, x: 200, y: 100 });

      await user.hover(screen.getByRole('button', { name: 'Trigger' }));
      await waitFor(() => {
        expect(screen.getByTestId('popover-wrapper').style.transform).toMatch(/^translate\(200px, /);
      });
    });
  });

  it('should render without error', async () => {
    render(
      <Popover className="test-class" popoverContent={<div />} title="Some title" isOpen>
        <label className="message">Test message</label>
      </Popover>
    );

    const wrapper = await screen.findByTestId('popover-wrapper');
    await waitFor(() => {
      expect(wrapper).toBeInTheDocument();
    });
    expect(screen.getByTestId('popover-element')).toBeInTheDocument(); //Manager
    expect(screen.getByTestId('popover-element')).toHaveTextContent('Test message');
    expect(screen.getByTestId('popover-wrapper')).toHaveTextContent('Some title'); //Popper
  });

  it('should render with a JSX title', async () => {
    render(
      <Popover popoverContent={<div />} title={<strong>Some title</strong>} isOpen>
        <label className="message">Test message</label>
      </Popover>
    );

    const wrapper = await screen.findByTestId('popover-wrapper');
    await waitFor(() => {
      expect(wrapper).toBeInTheDocument();
    });
    expect(screen.getByTestId('popover-title')).toContainElement(screen.getByText('Some title'));
  });

  it('should be able to set theme', async () => {
    const view = render(
      <div>
        <Popover popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    const wrapper = await screen.findByTestId('popover-wrapper');
    await waitFor(() => {
      expect(wrapper).toBeInTheDocument();
    });

    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-light');

    view.rerender(
      <div>
        <Popover id="popover-example" theme="dark" popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-light');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-dark');

    view.rerender(
      <div>
        <Popover id="popover-example" theme="warn" popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-dark');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-warn');

    view.rerender(
      <div>
        <Popover id="popover-example" theme="error" popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-warn');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-error');

    view.rerender(
      <div>
        <Popover id="popover-example" theme="info" popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-error');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-info');

    view.rerender(
      <div>
        <Popover id="popover-example" theme="success" popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-info');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-success');
  });

  it('should default to light theme on invalid theme prop', async () => {
    render(
      <div>
        <Popover id="popover-example" popoverContent={<div />} isOpen>
          Test message
        </Popover>
      </div>
    );
    const wrapper = await screen.findByTestId('popover-wrapper');
    await waitFor(() => {
      expect(wrapper).toBeInTheDocument();
    });

    expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-some-random-theme');
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-light');
  });

  it('should render popover when content is function', async () => {
    render(
      <div>
        <Popover
          id="popover-example"
          popoverContent={() => <div data-testid="popover-test-content">test</div>}
          placement="bottom-end"
          isOpen
        >
          Test message
        </Popover>
      </div>
    );
    const wrapper = await screen.findByTestId('popover-wrapper');
    await waitFor(() => {
      expect(wrapper).toBeInTheDocument();
    });
    expect(screen.getByTestId('popover-test-content')).toHaveTextContent('test');
  });

  it('should set up modifiers for a popover', async () => {
    render(
      <div>
        <Popover
          id="popover-example"
          popoverContent={() => <div data-testid="popover-test-content">test</div>}
          placement="bottom"
          modifiers={[
            {
              name: 'offset',
              options: {
                offset: [0, 8],
              },
            },
            {
              name: 'flip',
              options: {
                altBoundary: false,
              },
            },
          ]}
          isOpen
        >
          Test message
        </Popover>
      </div>
    );
    const wrapper = await screen.findByTestId('popover-wrapper');
    await waitFor(() => {
      expect(wrapper).toBeInTheDocument();
    });
    expect(screen.getByTestId('popover-test-content')).toHaveTextContent('test');
  });

  describe('triggers', () => {
    it('should register event handlers for multiple triggers', async () => {
      render(
        <Popover
          id="popover-example"
          popoverContent={() => <div>test</div>}
          placement="bottom-end"
          triggers={['hover', 'click']}
        >
          Test message
        </Popover>
      );
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.hover(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();
    });

    it('should open on focus and close on hover leave with focus and hover triggers', async () => {
      render(
        <Popover popoverContent={() => <div>test</div>} placement="bottom-end" triggers={['focus', 'hover']}>
          <button type="button">Test message</button>
        </Popover>
      );

      await user.tab();
      expect(screen.getByTestId('popover-wrapper')).toBeInTheDocument();

      await user.hover(screen.getByTestId('popover-element'));
      await user.unhover(screen.getByTestId('popover-element'));
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should not include any event handler if trigger is disabled', async () => {
      render(
        <Popover id="popover-example" popoverContent={() => <div>test</div>} placement="bottom-end" triggers="disabled">
          Test message
        </Popover>
      );
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.hover(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();

      await user.click(screen.getByTestId('popover-element'));
      expect(screen.getByTestId('popover-element')).toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });
  });

  describe('<Popover.WithRef />', () => {
    let virtualReferenceElement;

    beforeEach(() => {
      virtualReferenceElement = document.createElement('div');
      virtualReferenceElement.style.height = '100px';
      virtualReferenceElement.style.width = '100px';
      virtualReferenceElement.setAttribute('data-testid', 'target');
      document.body.appendChild(virtualReferenceElement);
    });

    afterEach(() => {
      document.body.removeChild(virtualReferenceElement);
    });

    it('should render without error', async () => {
      render(<Popover.WithRef popoverContent={<div />} refElement={virtualReferenceElement} isOpen />);
      const wrapper = await screen.findByTestId('popover-wrapper');
      await waitFor(() => {
        expect(wrapper).toBeInTheDocument();
      });
    });

    it('should report a prop type error when refElement is not a DOM element', () => {
      jest.spyOn(console, 'error').mockReturnValue();

      render(<Popover.WithRef popoverContent={<div />} refElement={{}} />);

      expect(console.error).toHaveBeenCalledWith(
        expect.stringContaining('Failed %s type'),
        'prop',
        expect.stringContaining('Invalid prop `refElement` supplied to `WithRef`'),
        expect.any(String)
      );
    });

    it('should not render if isOpen is false', () => {
      render(<Popover.WithRef popoverContent={<div />} refElement={virtualReferenceElement} />);
      expect(screen.queryByTestId('popover-element')).not.toBeInTheDocument();
      expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    });

    it('should render with default props', async () => {
      render(<Popover.WithRef popoverContent={<div />} refElement={virtualReferenceElement} isOpen />);
      const wrapper = await screen.findByTestId('popover-wrapper');
      await waitFor(() => {
        expect(wrapper).toBeInTheDocument();
      });
      expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-light');
      expect(screen.getByTestId('popover-wrapper')).toHaveStyle('position: absolute; top: auto; left: 0px;');
    });

    it('should render with given props', async () => {
      const arrowStyles = {
        color: 'red',
      };
      const wrapperStyles = {
        color: 'red',
      };

      render(
        <Popover.WithRef
          dts="popover-example"
          title="Big Bang"
          theme="dark"
          popoverClassNames="extra-class"
          popoverContent={<div />}
          refElement={virtualReferenceElement}
          arrowStyles={arrowStyles}
          wrapperStyles={wrapperStyles}
          placement="bottom-end"
          isOpen
        />
      );
      const wrapper = await screen.findByTestId('popover-wrapper');
      await waitFor(() => {
        expect(wrapper).toBeInTheDocument();
      });

      expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-dark');
      expect(screen.getByTestId('popover-wrapper')).toHaveClass('extra-class');
      expect(screen.getByTestId('popover-wrapper')).toHaveAttribute('data-test-selector', 'popover-example');
      expect(screen.getByTestId('popover-title')).toHaveTextContent('Big Bang');
      expect(screen.getByTestId('popover-arrow')).toHaveStyle('color: rgb(255, 0, 0);');
      expect(screen.getByTestId('popover-wrapper')).toHaveStyle(
        'position: absolute; top: 0px; left: auto; color: rgb(255, 0, 0);'
      );
    });

    it('should default to light theme prop', async () => {
      render(<Popover.WithRef popoverContent={<div />} refElement={virtualReferenceElement} isOpen />);
      const wrapper = await screen.findByTestId('popover-wrapper');
      await waitFor(() => {
        expect(wrapper).toBeInTheDocument();
      });

      expect(screen.getByTestId('popover-wrapper')).not.toHaveClass('popover-some-random-theme');
      expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-light');
    });

    it('should render popover when content is function', async () => {
      render(<Popover.WithRef popoverContent={() => <div>test</div>} refElement={virtualReferenceElement} isOpen />);
      const wrapper = await screen.findByTestId('popover-wrapper');
      await waitFor(() => {
        expect(wrapper).toBeInTheDocument();
      });
      expect(screen.getByTestId('popover-content')).toHaveTextContent('test');
    });

    it('should call getContainer to get boundary element if it is provided', async () => {
      const getContainer = jest.fn(() => document.body);
      render(
        <Popover.WithRef
          popoverContent={<div />}
          getContainer={getContainer}
          refElement={virtualReferenceElement}
          isOpen
        />
      );
      const wrapper = await screen.findByTestId('popover-wrapper');
      await waitFor(() => {
        expect(wrapper).toBeInTheDocument();
      });

      expect(getContainer).toHaveBeenCalledTimes(1);
    });
  });

  describe('<Popper />', () => {
    describe('renderArrowStyles()', () => {
      const defaultArrowStyles = { color: 'red' };
      let anchorEl;

      beforeEach(() => {
        anchorEl = document.createElement('div');
        Object.defineProperty(anchorEl, 'clientWidth', { configurable: true, value: 100 });
        Object.defineProperty(anchorEl, 'clientHeight', { configurable: true, value: 100 });
        document.body.appendChild(anchorEl);
      });

      afterEach(() => {
        document.body.removeChild(anchorEl);
      });

      it('should add styles for `bottom-start` and `top-start` placements', () => {
        expect(renderArrowStyles('bottom-start', defaultArrowStyles, anchorEl)).toEqual({
          left: 12,
          ...defaultArrowStyles,
        });
        expect(renderArrowStyles('top-start', defaultArrowStyles, anchorEl)).toEqual({
          left: 12,
          ...defaultArrowStyles,
        });
      });

      it('should add styles for `bottom-end` and `top-end` placements', () => {
        expect(renderArrowStyles('bottom-end', defaultArrowStyles, anchorEl)).toEqual({
          left: 'auto',
          right: 12,
          ...defaultArrowStyles,
        });
        expect(renderArrowStyles('top-end', defaultArrowStyles, anchorEl)).toEqual({
          left: 'auto',
          right: 12,
          ...defaultArrowStyles,
        });
      });

      it('should add styles for `left-start` and `right-start` placements', () => {
        expect(renderArrowStyles('left-start', defaultArrowStyles, anchorEl)).toEqual({
          top: 12,
          ...defaultArrowStyles,
        });
        expect(renderArrowStyles('right-start', defaultArrowStyles, anchorEl)).toEqual({
          top: 12,
          ...defaultArrowStyles,
        });

        // do nothing if container does not exist
        expect(renderArrowStyles('left-start', defaultArrowStyles)).toEqual(defaultArrowStyles);
      });

      it('should add styles for `left-end` and `right-end` placements', () => {
        expect(renderArrowStyles('left-end', defaultArrowStyles, anchorEl)).toEqual({
          top: 'auto',
          bottom: 12,
          ...defaultArrowStyles,
        });
        expect(renderArrowStyles('right-end', defaultArrowStyles, anchorEl)).toEqual({
          top: 'auto',
          bottom: 12,
          ...defaultArrowStyles,
        });

        // do nothing if container does not exist
        expect(renderArrowStyles('left-end', defaultArrowStyles)).toEqual(defaultArrowStyles);
      });
    });
  });
});

describe('defaults', () => {
  it('should open on hover with the light theme and auto placement', async () => {
    render(<Popover popoverContent={<div />}>Test message</Popover>);

    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
    await user.hover(screen.getByTestId('popover-element'));
    expect(screen.getByTestId('popover-wrapper')).toHaveClass('popover-light');
    expect(screen.getByTestId('popover-wrapper')).toHaveAttribute('placement', 'auto');
  });

  it('should be closed unless isOpen is set', () => {
    render(<Popover popoverContent={<div />}>Test message</Popover>);
    expect(screen.queryByTestId('popover-wrapper')).not.toBeInTheDocument();
  });
});
