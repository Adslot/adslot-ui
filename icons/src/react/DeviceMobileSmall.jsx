import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceMobileSmall = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <g fill="currentColor">
      <path d="M8 12.5c-.4 0-.8.4-.8.8s.4.8.8.8.8-.4.8-.8-.4-.8-.8-.8m0 1c-.1 0-.2-.1-.2-.2s.1-.2.2-.2.2.1.2.2-.1.2-.2.2" />
      <path d="M12.1 3.1q0-.15 0 0v-.6c0-.8-.7-1.5-1.5-1.5H5.4c-.8 0-1.5.7-1.5 1.5v11.1c0 .8.7 1.5 1.5 1.5h5.2c.8 0 1.5-.7 1.5-1.5zm-.6 8.4h-7V3.3h7zM5.4 1.6h5.2c.5 0 .9.4.9.9v.3h-7v-.3c0-.5.4-.9.9-.9m5.2 12.8H5.4c-.5 0-.9-.4-.9-.9v-1.4h7v1.4c0 .5-.4.9-.9.9" />
    </g>
  </svg>
));
SvgDeviceMobileSmall.displayName = 'DeviceMobileSmall';
SvgDeviceMobileSmall.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceMobileSmall;
