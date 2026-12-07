import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceMobile = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M10.1 3H5.9c-.4 0-.8.3-.8.7v8.6c0 .4.3.7.7.7H10c.4 0 .7-.3.7-.7V3.7c.2-.4-.2-.7-.6-.7m-2.6.6h1v.3h-1zm.5 9.1c-.3 0-.5-.2-.5-.5s.2-.5.5-.5.5.2.5.5-.2.5-.5.5m2.3-1.3H5.7V4.6h4.6z" />
  </svg>
));
SvgDeviceMobile.displayName = 'DeviceMobile';
SvgDeviceMobile.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceMobile;
