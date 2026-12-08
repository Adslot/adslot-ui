import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgSetupFail = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 17 17"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="#da4f49"
      d="M11.3 5.7q-.3-.3-.6 0L8.5 7.9 6.3 5.7q-.3-.3-.6 0t0 .6l2.2 2.2-2.2 2.2q-.3.3 0 .6c.1.1.2.1.3.1s.2 0 .3-.1l2.2-2.2 2.2 2.2c.1.1.2.1.3.1s.2 0 .3-.1q.3-.3 0-.6L9.1 8.5l2.2-2.2c.2-.2.2-.5 0-.6"
    />
    <path
      fill="#da4f49"
      d="M8.5 1.5c3.9 0 7 3.1 7 7s-3.1 7-7 7-7-3.1-7-7 3.1-7 7-7m0-1c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8"
    />
  </svg>
));
SvgSetupFail.displayName = 'SetupFail';
SvgSetupFail.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgSetupFail;
