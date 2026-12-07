import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDetails = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M14.9 12.3H5.7c-.4 0-.7.3-.7.7s.3.6.6.6h9.2c.4 0 .6-.3.6-.6.1-.4-.2-.7-.5-.7m0-4.9H5.7c-.4 0-.7.3-.7.7s.3.6.6.6h9.2c.4 0 .6-.3.6-.6.1-.4-.2-.7-.5-.7M5.7 3.8h9.2c.4 0 .6-.3.6-.6s-.3-.6-.6-.6H5.7c-.4-.1-.7.2-.7.5 0 .4.3.7.7.7m-3-2.1H1.1c-.3 0-.6.3-.6.7V4c0 .4.3.6.6.6h1.6c.4 0 .6-.3.6-.6V2.4c0-.4-.2-.7-.6-.7m0 4.9H1.1c-.4 0-.6.3-.6.6v1.6c0 .4.3.6.6.6h1.6c.4 0 .6-.3.6-.6V7.3c0-.4-.2-.7-.6-.7m0 5H1.1c-.4 0-.6.3-.6.6v1.5c0 .4.3.6.6.6h1.6c.4 0 .6-.3.6-.6v-1.6c0-.3-.2-.5-.6-.5" />
  </svg>
));
SvgDetails.displayName = 'Details';
SvgDetails.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDetails;
