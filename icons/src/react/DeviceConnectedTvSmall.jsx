import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceConnectedTvSmall = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path fill="none" d="M1 1h14v14H1z" />
    <path
      fill="currentColor"
      d="M13.7 2H2.2C1.5 2 1 2.6 1 3.3v8c0 .7.6 1.2 1.2 1.2h11.5c.7 0 1.2-.6 1.2-1.2v-8c.1-.7-.5-1.3-1.2-1.3m.7 9.3c0 .4-.3.7-.7.7H2.2c-.4 0-.7-.3-.7-.7v-8c0-.4.3-.7.7-.7h11.5c.4 0 .7.3.7.7zM11.1 14H4.9c-.2 0-.3-.2-.3-.4s.2-.4.3-.4h6.2c.2 0 .3.2.3.4s-.1.4-.3.4"
    />
  </svg>
));
SvgDeviceConnectedTvSmall.displayName = 'DeviceConnectedTvSmall';
SvgDeviceConnectedTvSmall.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceConnectedTvSmall;
