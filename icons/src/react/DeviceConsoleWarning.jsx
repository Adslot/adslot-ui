import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceConsoleWarning = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="#5d5e5f"
      d="M12 4.1H4.4C2.5 4.1 1 5.7 1 7.6c0 1.3 0 4.3 2.3 4.3 1.2 0 3.1-1.3 3.9-3h1.9c.8 1.6 2.7 3 3.9 3 2.3 0 2.3-3 2.3-4.3.1-1.9-1.4-3.5-3.3-3.5m1.1 7.2c-.9 0-2.8-1.2-3.4-2.8 0-.1-.2-.2-.3-.2H7c-.1 0-.2.1-.3.2-.6 1.5-2.5 2.8-3.4 2.8-1.5 0-1.7-1.9-1.7-3.7 0-1.6 1.2-2.9 2.8-2.9H12c1.5 0 2.8 1.3 2.8 2.9 0 1.8-.2 3.7-1.7 3.7"
    />
    <path
      fill="#5d5e5f"
      d="M4.3 5.9c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5c-.1-.8-.7-1.5-1.5-1.5m0 2.3c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9c-.1.5-.5.9-.9.9m8.9-1.1h-.9v-.9q0-.3-.3-.3c-.3 0-.3.1-.3.3v.9h-.9q-.3 0-.3.3t.3.3h.9v.9q0 .3.3.3c.3 0 .3-.1.3-.3v-.9h.9q.3 0 .3-.3t-.3-.3"
    />
  </svg>
));
SvgDeviceConsoleWarning.displayName = 'DeviceConsoleWarning';
SvgDeviceConsoleWarning.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceConsoleWarning;
