import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgThreeDots = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="none" d="M0 0h16v16H0z" />
    <circle cx={13.7} cy={8} r={1.8} fill="currentColor" />
    <circle cx={8} cy={8} r={1.8} fill="currentColor" />
    <circle cx={2.3} cy={8} r={1.8} fill="currentColor" />
  </svg>
));
SvgThreeDots.displayName = 'ThreeDots';
SvgThreeDots.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgThreeDots;
