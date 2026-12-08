import classnames from 'classnames';
import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';
import { expandDts } from '../../utils';
import invariant from '../../invariant';
import { useRadioGroup } from '../RadioGroup';
import './styles.css';

const SELECTION_KEYS = ['Enter', ' '];

const Radio = ({
  value,
  name,
  className,
  label,
  disabled = false,
  checked,
  onChange,
  text,
  icon,
  dts,
  inline,
  onKeyDown,
  ...rest
}) => {
  const {
    onChange: onGroupChange,
    value: groupValue,
    variant = 'default',
    name: radioName = name,
    registerValue,
  } = useRadioGroup();

  const hasGroupValue = !_.isNil(groupValue);
  const hasItemValue = !_.isNil(checked);

  invariant(!inline, 'Radio inline prop has been deprecated.');
  invariant(!(onChange && onGroupChange), 'Radio should not have onChange when used in a RadioGroup');
  invariant(!((icon || text) && variant !== 'box'), 'Radio with icon or text must use box variant.');
  invariant(!(hasGroupValue && hasItemValue), 'Radio checked state is handled by RadioGroup.');

  const radioId = React.useId();
  React.useEffect(() => registerValue?.(radioId, value), [registerValue, radioId, value]);

  const isChecked = hasGroupValue ? value === groupValue : !!checked;

  const iconClassName = classnames(['aui--radio-input-icon', { checked: isChecked, disabled }]);

  const handleChange = () => {
    if (disabled) return;
    onGroupChange?.(value);
    onChange?.(value);
  };

  const tabIndex = isChecked || (!disabled && (!hasGroupValue || groupValue?.length === 0)) ? 0 : -1;

  return (
    <div
      role="radio"
      {...rest}
      data-testid="radio-wrapper"
      aria-disabled={disabled ? 'true' : undefined}
      aria-checked={isChecked ? 'true' : 'false'}
      className={classnames(
        'aui--radio',
        {
          'aui--radio-box': variant === 'box',
          'aui--radio-default': variant === 'default',
          'is-reverse': icon,
          'is-selected': isChecked,
          'is-disabled': disabled,
          'has-text': text != null,
        },
        className
      )}
      data-aui-value={value}
      data-aui-radio-id={registerValue ? radioId : undefined}
      tabIndex={tabIndex}
      onKeyDown={(event) => {
        if (SELECTION_KEYS.includes(event.key) && !isChecked) {
          event.preventDefault();
          handleChange();
        }
        onKeyDown?.(event);
      }}
      {...expandDts(dts)}
    >
      <label className="aui--radio-label-container">
        <div className="aui--radio-input-container">
          <span className={iconClassName} />
          <input
            className="aui--radio-input"
            data-testid="radio-input"
            type="radio"
            name={radioName}
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            value={value}
          />
        </div>

        {label && (
          <div className="aui--radio-label">
            {icon && <div className="aui--radio-icon">{icon}</div>}
            <div>
              <div className="aui--radio-label-text">{label}</div>
              {text && <div className="aui--radio-text">{text}</div>}
            </div>
          </div>
        )}
      </label>
    </div>
  );
};

Radio.propTypes = {
  /**
   * Adds additional class names to the radio.
   */
  className: PropTypes.string,
  /**
   * The name of the radio input. Inside a RadioGroup, the group's `name` is used instead.
   */
  name: PropTypes.string,
  /**
   * The label shown beside the radio. `text` and `icon` are only shown when a label is given.
   */
  label: PropTypes.node,
  /**
   * additional text description to display below the label
   */
  text: PropTypes.node,
  /**
   * icon to display beside the label when parent group's `variant="box"`
   */
  icon: PropTypes.node,
  /**
   * The value passed to `onChange`, or to the RadioGroup's `onChange`, when this radio is selected.
   */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /**
   * Adds `data-test-selector` to the radio.
   */
  dts: PropTypes.string,
  /**
   * Prevents the radio from being selected.
   */
  disabled: PropTypes.bool,
  /**
   * Called with the radio's `value` when it is selected. Inside a RadioGroup, use the group's `onChange` instead.
   * @param {string|number} value - the radio value
   */
  onChange: PropTypes.func,
  /**
   * Called on every keydown on the radio, after its own Enter and Space handling.
   * @param {KeyboardEvent} event - the keydown event
   */
  onKeyDown: PropTypes.func,
  /**
   * checked status of the radio input
   */
  checked: PropTypes.bool,
  /**
   * @deprecated use orientation="horizontal" on the RadioGroup instead
   */
  inline: PropTypes.bool,
};

export default Radio;
