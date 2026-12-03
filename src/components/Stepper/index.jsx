import React from 'react';
import _ from 'lodash';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { expandDts } from '../../utils';
import './styles.css';

const StepperStep = ({
  id,
  label = '',
  children,
  disabled = false,
  stepIndex,
  onClick,
  isActive,
  isCompleted,
  className,
}) => {
  const baseId = React.useId();
  const itemId = `${baseId}-item`;
  const labelId = `${baseId}-label`;
  const statusId = `${baseId}-status`;
  const classNames = classnames(
    'aui--step',
    {
      active: isActive,
      completed: isCompleted,
      disabled,
    },
    className
  );
  const current = isActive ? 'step' : undefined;

  return (
    <li className={classNames} aria-current={onClick ? undefined : current}>
      {onClick ? (
        <button
          type="button"
          id={itemId}
          className="aui--step-item"
          disabled={disabled}
          onClick={() => onClick(id)}
          aria-current={current}
          aria-labelledby={_.join(_.compact([itemId, label && labelId, isCompleted && statusId]), ' ')}
        >
          {children ? children : stepIndex + 1}
        </button>
      ) : (
        <div id={itemId} className="aui--step-item">
          {children ? children : stepIndex + 1}
        </div>
      )}
      {!!label && (
        <div id={labelId} className="aui--step-label">
          {label}
        </div>
      )}
      {isCompleted && (
        <span className="sr-only" id={statusId}>
          completed
        </span>
      )}
    </li>
  );
};

StepperStep.propTypes = {
  /**
   * The unique identifier of the step, passed to `onClick`
   */
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  /**
   * The label displayed below the step, which also names the step for assistive technology
   */
  label: PropTypes.node,
  /**
   * Callback fired with the step `id` when the step is clicked, which renders the step as a button
   */
  onClick: PropTypes.func,
  /**
   * Disables the step button
   */
  disabled: PropTypes.bool,
  /**
   * Marks the step as the current step
   */
  isActive: PropTypes.bool,
  /**
   * Marks the step as completed
   */
  isCompleted: PropTypes.bool,
  /**
   * Custom content rendered in place of the step number
   */
  children: PropTypes.node,
  /**
   * Additional class name for the step
   */
  className: PropTypes.string,
  /**
   * Internal, set by the Stepper from the position of the step
   */
  stepIndex: PropTypes.number,
};

const Stepper = ({ children, dts, className }) => {
  const steps = _.filter(React.Children.toArray(children), (child) => child.type === StepperStep);

  return (
    <ol className={classnames('aui--stepper', className)} data-testid="stepper-component" {...expandDts(dts)}>
      {_.map(steps, (child, index) => React.cloneElement(child, { stepIndex: index }))}
    </ol>
  );
};

Stepper.propTypes = {
  /**
   * The `Stepper.Step` elements to render
   */
  children: PropTypes.node.isRequired,
  /**
   * The data-test-selector attribute value
   */
  dts: PropTypes.string,
  /**
   * Additional class name for the stepper
   */
  className: PropTypes.string,
};

Stepper.Step = StepperStep;

export default Stepper;
