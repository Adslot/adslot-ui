import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgStatusTickScheduled = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#00adee"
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
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m10.91 5.37-4.13 5.26-1.69-2.01"
    />
  </svg>
));
SvgStatusTickScheduled.displayName = 'StatusTickScheduled';
SvgStatusTickScheduled.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgStatusTickScheduled;
