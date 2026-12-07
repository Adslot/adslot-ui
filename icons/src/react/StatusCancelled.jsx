import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgStatusCancelled = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <circle cx={8} cy={8} r={7} />
    <path
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="m6.07 6.07 3.86 3.86m0-3.86L6.07 9.93"
    />
  </svg>
));
SvgStatusCancelled.displayName = 'StatusCancelled';
SvgStatusCancelled.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgStatusCancelled;
