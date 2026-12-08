import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeliveryReporting = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="#231f20"
      d="M13.1 6.2 10.3 10c.2.1.5.3.6.5l2.8-3.7c-.2-.3-.4-.4-.6-.6m-6.6 0c-.2.2-.4.4-.6.4l2.9 3.7c.2-.2.4-.4.6-.5zM4.2 6 2.5 7.4c.3.2.4.4.5.6l1.7-1.5c-.2-.1-.4-.3-.5-.5m2-.2c.1-.1.1-.3.1-.4 0-.5-.4-.9-.9-.9s-.9.4-.9.9v.3c.1.2.3.5.5.6.1.1.2.1.4.1h.2q.45-.15.6-.6m4.4 4.9c0-.1-.1-.1-.1-.2l-.1-.1-.1-.1c-.1 0-.1 0-.2-.1h-.2c-.1 0-.3 0-.4.1-.1 0-.1.1-.2.1l-.1.1s-.1.1-.1.2c-.1.1-.1.3-.1.4 0 .5.4.9.9.9s.9-.4.9-.9c0-.1-.1-.3-.2-.4m3.6-6.2c-.5 0-.9.4-.9.9 0 .2 0 .3.1.4.1.2.3.4.6.5h.2c.5 0 .9-.4.9-.9s-.4-.9-.9-.9m-12 3.2c-.1-.1-.2-.1-.4-.1-.5 0-.9.4-.9.9s.4.9.9.9.9-.4.9-.9"
    />
  </svg>
));
SvgDeliveryReporting.displayName = 'DeliveryReporting';
SvgDeliveryReporting.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeliveryReporting;
