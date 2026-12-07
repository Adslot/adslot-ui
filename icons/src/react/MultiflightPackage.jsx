import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMultiflightPackage = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="currentColor"
      d="M15.2 1.8s0-.1-.1-.1h-.3L1 8.1c-.1 0-.2.2-.2.3s.1.3.2.3l4.3 1.4 1.8 4c0 .1.1.1.1.1s.1.1.2.1h.1c.1 0 .1 0 .2-.1l.1-.1 1.6-2.7 4.4 1.4c.1 0 .2 0 .3-.1s.2-.2.2-.3zq0 .15 0 0m-2.6 1.6-7 6.1-3.4-1.2zm-4.2 7.7.4.1-.5.9zm-.6-.7-.4 2.3L6.1 10l6.1-5.3zm5.8 1.7-4.2-1.4-.7-.3 5.7-7.3z"
    />
  </svg>
));
SvgMultiflightPackage.displayName = 'MultiflightPackage';
SvgMultiflightPackage.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMultiflightPackage;
