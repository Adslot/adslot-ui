import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import ReactDOM from 'react-dom';
import DismissibleFocusTrap from '../DismissibleFocusTrap';
import { expandDts } from '../../utils';
import Button from '../Button';
import './styles.css';

// Counts mounted modal panels so the body scroll lock is only released once the last one closes.
let modalPanelCount = 0;

const ActionPanel = React.forwardRef(
  (
    {
      title,
      size = 'large',
      onClose,
      onEscapeClose,
      isModal = false,
      children,
      actionButton = null,
      cancelButton = null,
      visuallyHidden,
      disableFocusTrap = false,
      className,
      dts,
    },
    ref
  ) => {
    const titleId = React.useId();

    React.useLayoutEffect(() => {
      if (!isModal) return undefined;

      modalPanelCount += 1;
      document.body.classList.add('modal-open');

      return () => {
        modalPanelCount -= 1;
        if (modalPanelCount === 0) document.body.classList.remove('modal-open');
      };
    }, [isModal]);

    const onEscapeHandler = (event) => {
      onEscapeClose?.(event);
      if (event.defaultPrevented) return;
      onClose?.();
    };

    const defaultCancelButton = (
      <>
        {actionButton ? (
          <Button onClick={onClose} className="close-button" dts="header-close-button">
            Cancel
          </Button>
        ) : (
          <Button
            onClick={onClose}
            className={classNames('close-button', 'close-svg-icon')}
            dts="header-close-button"
            icon={<div className="close-icon" />}
            aria-label={'Close'}
          />
        )}
      </>
    );

    const actionPanel = (
      <div ref={ref}>
        <div
          className={classNames(isModal ? 'aui--action-panel-backdrop' : 'hide', { 'visually-hidden': visuallyHidden })}
        />
        <div
          data-testid="action-panel-modal-wrapper"
          className={classNames('aui--action-panel-wrapper', {
            'aui--action-panel-modal-wrapper': isModal,
            'visually-hidden': visuallyHidden,
          })}
        >
          <div
            aria-modal={isModal ? 'true' : undefined}
            aria-labelledby={isModal ? titleId : undefined}
            role={isModal ? 'dialog' : undefined}
            data-testid="action-panel-wrapper"
            className={classNames('aui--action-panel', `is-${size}`, { 'action-modal': isModal }, className)}
            {...expandDts(dts)}
          >
            <DismissibleFocusTrap
              disabled={!isModal || disableFocusTrap}
              onEscape={visuallyHidden ? undefined : onEscapeHandler}
            >
              <div
                data-testid="action-panel-header"
                className={classNames('aui--action-panel-header', { 'has-actions': actionButton })}
              >
                <div id={titleId} data-testid="action-panel-title" className="title">
                  {title}
                </div>
                <span className="actions">
                  {cancelButton ? cancelButton : defaultCancelButton}
                  {actionButton}
                </span>
              </div>
              <div data-testid="action-panel-body" className="aui--action-panel-body">
                {children}
              </div>
            </DismissibleFocusTrap>
          </div>
        </div>
      </div>
    );

    return isModal ? ReactDOM.createPortal(actionPanel, document.body) : actionPanel;
  }
);

ActionPanel.propTypes = {
  /**
   * The heading shown in the panel's header.
   */
  title: PropTypes.node.isRequired,
  /**
   * Controls the panel width: `small` (500px), `medium` (700px) or `large` (1000px).
   * `large` is intended to be used in a modal.
   */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /**
   * Called when the built-in close button is clicked, or when Escape is pressed in a modal panel.
   * A custom `cancelButton` must handle its own click.
   */
  onClose: PropTypes.func.isRequired,
  /**
   * Called with the keydown event when Escape is pressed in a modal panel, before `onClose`.
   * Call `event.preventDefault()` to keep the panel open.
   */
  onEscapeClose: PropTypes.func,
  /**
   * Renders the panel over a backdrop in a portal on `document.body`,
   * and stops the page from scrolling while it is open.
   */
  isModal: PropTypes.bool,
  /**
   * The content of the panel body.
   */
  children: PropTypes.node.isRequired,
  /**
   * A button shown at the right of the header, such as a Save button.
   * When given, the built-in close button becomes a "Cancel" text button.
   */
  actionButton: PropTypes.node,
  /**
   * Replaces the built-in close or "Cancel" button.
   */
  cancelButton: PropTypes.node,
  /**
   * Hides the modal with css, but keeps it mounted.
   * This should only be used if you need to launch an ActionPanel
   * from within another ActionPanel.
   */
  visuallyHidden: PropTypes.bool,
  /**
   * Stops a modal panel from trapping focus, focusing its first control on open
   * and closing on Escape.
   */
  disableFocusTrap: PropTypes.bool,
  /**
   * Adds additional class names to the panel.
   */
  className: PropTypes.string,
  /**
   * Adds `data-test-selector` to the panel.
   */
  dts: PropTypes.string,
};

export default ActionPanel;
