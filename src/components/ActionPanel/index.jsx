import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import ReactDOM from 'react-dom';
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
      isModal = false,
      children,
      actionButton = null,
      cancelButton = null,
      visuallyHidden,
      className,
      dts,
    },
    ref
  ) => {
    React.useLayoutEffect(() => {
      if (!isModal) return undefined;

      modalPanelCount += 1;
      document.body.classList.add('modal-open');

      return () => {
        modalPanelCount -= 1;
        if (modalPanelCount === 0) document.body.classList.remove('modal-open');
      };
    }, [isModal]);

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
            data-testid="action-panel-wrapper"
            className={classNames('aui--action-panel', `is-${size}`, { 'action-modal': isModal }, className)}
            {...expandDts(dts)}
          >
            <div
              data-testid="action-panel-header"
              className={classNames('aui--action-panel-header', { 'has-actions': actionButton })}
            >
              <div data-testid="action-panel-title" className="title">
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
          </div>
        </div>
      </div>
    );

    return isModal ? ReactDOM.createPortal(actionPanel, document.body) : actionPanel;
  }
);

ActionPanel.propTypes = {
  title: PropTypes.node.isRequired,
  // large is intended to be used in a modal
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  onClose: PropTypes.func.isRequired,
  isModal: PropTypes.bool,
  children: PropTypes.node.isRequired,
  actionButton: PropTypes.node,
  cancelButton: PropTypes.node,
  /**
   * Hides the modal with css, but keeps it mounted.
   * This should only be used if you need to launch an ActionPanel
   * from within another ActionPanel.
   */
  visuallyHidden: PropTypes.bool,
  className: PropTypes.string,
  dts: PropTypes.string,
};

export default ActionPanel;
