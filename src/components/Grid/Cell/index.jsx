import classnames from 'classnames';
import React from 'react';
import PropTypes from 'prop-types';
import { expandDts, classSuffixHelper, getButtonProps } from '../../../utils';
import './styles.css';

const GridCell = ({
  children,
  classSuffixes = [],
  onClick,
  stretch = false,
  dts,
  addonClassNames = [],
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
}) => {
  const componentClass = 'grid-component-cell';
  const classesList = classSuffixHelper({
    classSuffixes,
    suffixOptions: {
      stretch,
      clickable: onClick && !ariaDisabled,
    },
    componentClass,
  });
  const className = classnames(`${componentClass}${classesList}`, ...addonClassNames);
  const buttonProps = ariaHidden ? { 'aria-hidden': true } : getButtonProps(onClick, ariaLabel);
  const extraProps = onClick ? { onClick } : {};

  return (
    <div
      data-testid="grid-cell-wrapper"
      className={className}
      aria-busy={ariaBusy || undefined}
      aria-disabled={ariaDisabled || undefined}
      {...extraProps}
      {...buttonProps}
      {...expandDts(dts)}
    >
      {children}
    </div>
  );
};

GridCell.propTypes = {
  /**
   * list of addOn classNames as array of strings
   */
  addonClassNames: PropTypes.arrayOf(PropTypes.string),
  /**
   * hides the gridCell from assistive technology; a clickable gridCell then stays mouse-only and is not focusable
   */
  'aria-hidden': PropTypes.bool,
  /**
   * accessible name of the gridCell when it is clickable
   */
  'aria-label': PropTypes.string,
  /**
   * marks the gridCell as busy while what it controls is loading
   */
  'aria-busy': PropTypes.bool,
  /**
   * marks a clickable gridCell as unavailable while keeping it focusable; onClick still decides whether to act
   */
  'aria-disabled': PropTypes.bool,
  /**
   * the children to be rendered
   */
  children: PropTypes.node,
  classSuffixes: PropTypes.arrayOf(PropTypes.string),
  /**
   * data-test-selector of the gridCell
   */
  dts: PropTypes.string,
  /**
   * function that will be called when gridCell is clicked
   */
  onClick: PropTypes.func,
  /**
   * determines if gridCell should be stretched
   */
  stretch: PropTypes.bool,
};

export default GridCell;
