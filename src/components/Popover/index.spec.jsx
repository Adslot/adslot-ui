import _ from 'lodash';
import React from 'react';
import { render, screen, waitFor, user } from 'testing';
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

  it('should pass the popover element to popperRef', async () => {
    const popperRef = jest.fn();
    render(
      <Popover popoverContent={<div />} popperRef={popperRef} isOpen>
        Test message
      </Popover>
    );

    await waitFor(() => expect(popperRef).toHaveBeenCalledWith(screen.getByTestId('popover-wrapper')));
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
