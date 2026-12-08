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
