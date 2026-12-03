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
  const classNames = classnames(
    'aui--step',
    {
      active: isActive,
      completed: isCompleted,
      disabled,
    },
    className
  );

  return (
    <li className={classNames} aria-current={isActive ? 'step' : undefined}>
      {onClick ? (
        <button type="button" className="aui--step-item" disabled={disabled} onClick={() => onClick(id)}>
          {children ? children : stepIndex + 1}
        </button>
      ) : (
        <div className="aui--step-item">{children ? children : stepIndex + 1}</div>
      )}
      {!!label && <p className="aui--step-label">{label}</p>}
    </li>
  );
};

StepperStep.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  isActive: PropTypes.bool,
  isCompleted: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  stepIndex: PropTypes.number,
};

const Stepper = ({ children, dts, className }) => {
  const steps = _.filter(React.Children.toArray(children), React.isValidElement);

  return (
    <ol className={classnames('aui--stepper', className)} data-testid="stepper-component" {...expandDts(dts)}>
      {_.map(steps, (child, index) => React.cloneElement(child, { key: child.key, ...child.props, stepIndex: index }))}
    </ol>
  );
};

Stepper.propTypes = {
  children: PropTypes.node.isRequired,
  dts: PropTypes.string,
  className: PropTypes.string,
};

Stepper.Step = StepperStep;

export default Stepper;
