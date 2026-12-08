import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Button from '../Button';
import ActionPanel from '.';

const makeProps = (override) =>
  _.merge(
    {
      title: 'Action Panel',
      size: 'small',
      onClose: _.noop,
      children: <div>content</div>,
    },
    override
  );

it('should render with defaults', () => {
  const view = render(<ActionPanel {...makeProps()} />);
  expect(screen.getByTestId('action-panel-header')).toBeInTheDocument();
  expect(screen.getByTestId('action-panel-header')).toHaveClass('aui--action-panel-header');
  expect(screen.getByTestId('action-panel-title')).toHaveClass('title');
  expect(screen.getByTestId('action-panel-title')).toHaveTextContent('Action Panel');

  expect(screen.getByTestId('action-panel-body')).toBeInTheDocument();
  expect(screen.getByTestId('action-panel-body')).toHaveClass('aui--action-panel-body');

  expect(view.baseElement).not.toHaveClass('modal-open');
});

it('should render as a modal', () => {
  const view = render(
    <ActionPanel {...makeProps({ isModal: true, size: 'large', actionButton: <Button>Action</Button> })} />
  );

  expect(view.baseElement).toHaveClass('modal-open');
  expect(screen.getByTestId('action-panel-modal-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('action-panel-wrapper')).toHaveClass('aui--action-panel is-large action-modal');
  expect(screen.getAllByTestId('button-wrapper')[0]).toHaveTextContent('Cancel'); // default cancel text is 'Cancel'
  view.unmount();
  expect(view.baseElement).not.toHaveClass('modal-open');
});

it('should not render modal when isModal is false', () => {
  const view = render(
    <ActionPanel {...makeProps({ isModal: false, size: 'large', actionButton: <Button>Action</Button> })} />
  );
  expect(view.baseElement).not.toHaveClass('modal-open');
  view.unmount();
  expect(view.baseElement).not.toHaveClass('modal-open');
});

it('should keep the modal-open class until every modal panel is closed', () => {
  const { unmount: unmountFirst } = render(<ActionPanel {...makeProps({ isModal: true })} />);
  const { unmount: unmountSecond } = render(<ActionPanel {...makeProps({ isModal: true })} />);
  expect(document.body).toHaveClass('modal-open');

  unmountSecond();
  expect(document.body).toHaveClass('modal-open');

  unmountFirst();
  expect(document.body).not.toHaveClass('modal-open');
});

it('should remove the modal-open class when unmounted while visuallyHidden', () => {
  const view = render(<ActionPanel {...makeProps({ isModal: true, visuallyHidden: true })} />);
  expect(view.baseElement).toHaveClass('modal-open');

  view.unmount();
  expect(view.baseElement).not.toHaveClass('modal-open');
});

it('should trap focus inside the modal', async () => {
  render(
    <ActionPanel {...makeProps({ isModal: true })}>
      <button>Button</button>
      <input type="search" />
    </ActionPanel>
  );

  expect(screen.getAllByRole('button')[0]).toHaveFocus();

  await user.tab();
  expect(screen.getAllByRole('button')[1]).toHaveFocus();
  await user.tab();
  expect(screen.getByRole('searchbox')).toHaveFocus();
  await user.tab();
  expect(screen.getAllByRole('button')[0]).toHaveFocus();

  await user.tab({ shift: true });
  expect(screen.getByRole('searchbox')).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getAllByRole('button')[1]).toHaveFocus();
  await user.tab({ shift: true });
  expect(screen.getAllByRole('button')[0]).toHaveFocus();
});

it('should call onEscapeClose', async () => {
  const onEscapeClose = jest.fn();
  render(
    <ActionPanel {...makeProps({ isModal: true, onEscapeClose })}>
      <button>Button</button>
      <input type="search" />
    </ActionPanel>
  );

  await user.tab();
  await user.keyboard('[Escape]');
  expect(onEscapeClose).toHaveBeenCalledTimes(1);
});

it('should not close when onEscapeClose prevents default', async () => {
  const onEscapeClose = (event) => event.preventDefault();
  const onClose = jest.fn();
  render(
    <ActionPanel {...makeProps({ isModal: true, onClose, onEscapeClose })}>
      <button>Button</button>
      <input type="search" />
    </ActionPanel>
  );

  await user.tab();
  await user.keyboard('[Escape]');
  expect(onClose).not.toHaveBeenCalled();
});

it('should focus the originally focused element when closing a nested action panel', async () => {
  const TestComponent = () => {
    const [showNestedActionPanel, setShowNestedActionPanel] = React.useState(false);
    return (
      <ActionPanel {...makeProps({ isModal: true, visuallyHidden: showNestedActionPanel })}>
        <button data-testid="show-nested" onClick={() => setShowNestedActionPanel(true)} />
        {showNestedActionPanel && (
          <ActionPanel
            {...makeProps({ isModal: true })}
            cancelButton={<button data-testid="nested-cancel" onClick={() => setShowNestedActionPanel(false)} />}
          >
            ...
          </ActionPanel>
        )}
      </ActionPanel>
    );
  };
  render(<TestComponent />);

  await user.tab();
  expect(screen.getByTestId('show-nested')).toHaveFocus();
  await user.keyboard('[Enter]');

  expect(screen.getAllByTestId('action-panel-modal-wrapper')[0]).toHaveClass('visually-hidden');
  expect(screen.getAllByTestId('action-panel-wrapper')).toHaveLength(2);
  expect(screen.getByTestId('nested-cancel')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(screen.getByTestId('show-nested')).toHaveFocus();
});

it('should give focus back to the opener when a nested action panel closes both panels', async () => {
  const TestComponent = () => {
    const [show, setShow] = React.useState(false);
    const [showNested, setShowNested] = React.useState(false);
    return (
      <>
        <button onClick={() => setShow(true)}>Open</button>
        {show && (
          <ActionPanel {...makeProps({ isModal: true, visuallyHidden: showNested })}>
            <button onClick={() => setShowNested(true)}>Open nested</button>
            {showNested && (
              <ActionPanel
                {...makeProps({ isModal: true })}
                actionButton={
                  <button
                    onClick={() => {
                      setShow(false);
                      setShowNested(false);
                    }}
                  >
                    Done
                  </button>
                }
              />
            )}
          </ActionPanel>
        )}
      </>
    );
  };
  render(<TestComponent />);

  await user.click(screen.getByText('Open'));
  await user.click(screen.getByText('Open nested'));
  await user.click(screen.getByText('Done'));

  expect(screen.queryByTestId('action-panel-wrapper')).not.toBeInTheDocument();
  expect(screen.getByText('Open')).toHaveFocus();
});

it('should call onClose when Escape is pressed in a modal', async () => {
  const onClose = jest.fn();
  render(<ActionPanel {...makeProps({ isModal: true, onClose })} />);

  await user.keyboard('[Escape]');
  expect(onClose).toHaveBeenCalledTimes(1);
});

it('should ignore Escape while visually hidden', async () => {
  const onClose = jest.fn();
  render(<ActionPanel {...makeProps({ isModal: true, visuallyHidden: true, onClose })} />);

  await user.keyboard('[Escape]');
  expect(onClose).not.toHaveBeenCalled();
});

it('should not trap focus or close on Escape with disableFocusTrap', async () => {
  const onClose = jest.fn();
  render(<ActionPanel {...makeProps({ isModal: true, disableFocusTrap: true, onClose })} />);

  expect(screen.getByRole('button', { name: 'Close' })).not.toHaveFocus();
  await user.keyboard('[Escape]');
  expect(onClose).not.toHaveBeenCalled();
});

it('should never trap focus in an inline panel', async () => {
  const onClose = jest.fn();
  render(<ActionPanel {...makeProps({ disableFocusTrap: false, onClose })} />);

  expect(screen.getByRole('button', { name: 'Close' })).not.toHaveFocus();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await user.keyboard('[Escape]');
  expect(onClose).not.toHaveBeenCalled();
});

it('should label the modal dialog with its title', () => {
  render(<ActionPanel {...makeProps({ isModal: true, title: <span>Edit campaign</span> })} />);

  expect(screen.getByRole('dialog', { name: 'Edit campaign' })).toHaveAttribute('aria-modal', 'true');
});

it('should keep focus on an autoFocus control and give it back to the opener on Escape', async () => {
  const TestComponent = () => {
    const [show, setShow] = React.useState(false);
    return (
      <>
        <button onClick={() => setShow(true)}>Open</button>
        {show && (
          <ActionPanel {...makeProps({ isModal: true, onClose: () => setShow(false) })}>
            <input aria-label="Name" autoFocus />
          </ActionPanel>
        )}
      </>
    );
  };
  render(<TestComponent />);

  await user.click(screen.getByText('Open'));
  expect(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus();

  await user.keyboard('[Escape]');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByText('Open')).toHaveFocus();
});

it('should not throw on Escape when onClose is missing', async () => {
  jest.spyOn(console, 'error').mockReturnValue();
  const onError = jest.fn();
  window.addEventListener('error', onError);
  render(
    <ActionPanel title="Action Panel" isModal>
      content
    </ActionPanel>
  );

  await user.keyboard('[Escape]');
  window.removeEventListener('error', onError);
  expect(onError).not.toHaveBeenCalled();
});

it('should hide the modal with the visuallyHidden prop', () => {
  render(<ActionPanel {...makeProps({ isModal: true, visuallyHidden: true })} />);

  expect(screen.getByTestId('action-panel-modal-wrapper')).toHaveClass('visually-hidden');
});

it('should render a user specified text on the cancel button', () => {
  render(
    <ActionPanel
      {...makeProps({
        isModal: true,
        size: 'large',
        actionButton: <Button>Action</Button>,
        cancelButton: <Button>This is a cancel text</Button>,
      })}
    />
  );
  expect(screen.getAllByTestId('button-wrapper')[0]).toHaveTextContent('This is a cancel text');
});

it('should render a close icon button that calls onClose when there is no action button', async () => {
  const onClose = jest.fn();
  render(<ActionPanel {...makeProps({ onClose })} />);

  const closeButton = screen.getByDts('header-close-button');
  expect(closeButton).toHaveAccessibleName('Close');
  expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();

  await user.click(closeButton);
  expect(onClose).toHaveBeenCalledTimes(1);
});

it('should render a Cancel button that calls onClose when there is an action button', async () => {
  const onClose = jest.fn();
  render(<ActionPanel {...makeProps({ onClose, actionButton: <Button>Action</Button> })} />);

  expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
  const cancelButton = screen.getByDts('header-close-button');
  expect(cancelButton).toHaveAccessibleName('Cancel');
  expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();

  await user.click(cancelButton);
  expect(onClose).toHaveBeenCalledTimes(1);
});

it('should replace the built-in close button with a custom cancelButton that handles its own click', async () => {
  const onClose = jest.fn();
  const onCancel = jest.fn();
  render(<ActionPanel {...makeProps({ onClose, cancelButton: <Button onClick={onCancel}>Discard</Button> })} />);

  expect(screen.queryByDts('header-close-button')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Discard' }));
  expect(onCancel).toHaveBeenCalledTimes(1);
  expect(onClose).not.toHaveBeenCalled();
});
