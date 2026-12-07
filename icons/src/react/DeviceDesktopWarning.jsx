import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceDesktopWarning = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="#fff"
      d="M2.4 10.6q.3 0 .3-.3V3.7c0-.1.1-.1.1-.1h10.3c.1 0 .1.1.1.1v6.6q0 .3.3.3c.3 0 .3-.1.3-.3V3.7c0-.4-.3-.7-.7-.7H2.8c-.4 0-.7.4-.7.7v6.6q0 .3.3.3m12.3.6h-6q-.3 0-.3.3v.1h-.9v-.2q0-.3-.3-.3h-6q-.3 0-.3.3v.7c.1.5.4.9.8.9h12.5c.4 0 .8-.3.8-.8v-.7q-.15-.3-.3-.3m-.3 1c0 .1-.1.2-.2.2H1.7c-.1 0-.2-.1-.2-.2v-.4H7c0 .2.2.4.5.4h.9c.3 0 .5-.2.5-.4h5.4v.4z"
    />
  </svg>
));
SvgDeviceDesktopWarning.displayName = 'DeviceDesktopWarning';
SvgDeviceDesktopWarning.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceDesktopWarning;
