import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgStatusPaused = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M6.25 5.99v4.02m3.5-4.02v4.02"
    />
  </svg>
));
SvgStatusPaused.displayName = 'StatusPaused';
SvgStatusPaused.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgStatusPaused;
