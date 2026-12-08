import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceConnectedTv = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M14.2 1.2H1.8c-.7 0-1.3.6-1.3 1.3v8.6c0 .7.6 1.3 1.3 1.3h12.3c.7 0 1.3-.6 1.3-1.3V2.5c.1-.7-.5-1.3-1.2-1.3m0 9.9q0 .15 0 0l-12.4.1s-.1 0-.1-.1V2.5c0-.1 0-.1.1-.1h12.3s.1 0 .1.1zm-2.9 2.1H4.7c-.2 0-.4.2-.4.4s.2.4.4.4h6.6c.2 0 .4-.2.4-.4s-.2-.4-.4-.4" />
  </svg>
));
SvgDeviceConnectedTv.displayName = 'DeviceConnectedTv';
SvgDeviceConnectedTv.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceConnectedTv;
