import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceDesktop = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M14.2 11.8V3.5c0-.3-.2-.6-.5-.6H2.2c-.3 0-.5.3-.5.6v8.3H0v.7c0 .3.2.6.5.6h15c.3 0 .5-.3.5-.6v-.7zm-5.1.2H6.9v-.4H9v.4zm4.1-.9H2.8v-7h10.4z" />
  </svg>
));
SvgDeviceDesktop.displayName = 'DeviceDesktop';
SvgDeviceDesktop.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceDesktop;
