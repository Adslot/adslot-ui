import classnames from 'classnames';
import React from 'react';
import PropTypes from 'prop-types';
import { getButtonProps } from '../../utils';
import './styles.css';

const defaultComponentClass = 'tag-component';

export const ActionButton = ({ onAction, id, actionIcon, actionLabel = 'Remove' }) => {
  const onClick = () => onAction(id);
  return (
    <span
      data-testid="tag-action-button"
      className="action-button"
      onClick={onClick}
      {...getButtonProps(onClick, actionLabel)}
    >
      {actionIcon || (
        <span data-testid="tag-action-icon" className="action-icon">
          &#x2715;
        </span>
      )}
    </span>
  );
};

ActionButton.propTypes = {
  id: PropTypes.string.isRequired,
  onAction: PropTypes.func.isRequired,
  actionIcon: PropTypes.node,
  actionLabel: PropTypes.string,
};

const Tag = ({
  children,
  inverse,
  id = 'default',
  onAction,
  accent,
  className,
  actionIcon,
  actionLabel,
  dts: customDts,
}) => {
  const classes = classnames([
    defaultComponentClass,
    {
      [`${defaultComponentClass}-inverse`]: inverse,
      [`${defaultComponentClass}-accent accent-${accent}`]: accent,
      [`${defaultComponentClass}-actionable`]: onAction,
    },
    className,
  ]);
  const dts = customDts || `tag-${id}`;

  return (
    <span data-testid="tag-wrapper" className={classes} data-test-selector={dts}>
      {children}
      {onAction ? <ActionButton {...{ onAction, id, actionIcon, actionLabel }} /> : null}
    </span>
  );
};

Tag.propTypes = {
  /**
   * The content of the tag.
   */
  children: PropTypes.node.isRequired,
  /**
   * Identifies the tag. It is passed to `onAction` and used in the default `dts`.
   */
  id: PropTypes.string,
  /**
   * Adds the `tag-component-accent` and `accent-<accent>` classes, for custom styling.
   * A `label` inside an accented tag is shown in bold.
   */
  accent: PropTypes.string,
  /**
   * Adds additional class names to the tag.
   */
  className: PropTypes.string,
  /**
   * Uses the light style: a light grey background with a left border.
   */
  inverse: PropTypes.bool,
  /**
   * Shows an action button on the tag, and is called when it is clicked.
   * @param {string} id - the tag id
   */
  onAction: PropTypes.func,
  /**
   * Replaces the default ✕ icon of the action button.
   */
  actionIcon: PropTypes.node,
  /**
   * The accessible name of the action button. Defaults to `Remove`.
   */
  actionLabel: PropTypes.string,
  /**
   * Adds `data-test-selector` to the tag. Defaults to `tag-<id>`.
   */
  dts: PropTypes.string,
};

export default Tag;
