import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgGlobe = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M8 1C4.1 1 1 4.1 1 8s3.1 7 7 7 7-3.1 7-7-3.1-7-7-7m.9 12.9c-.2 0-.4 0-.6.1v-2.7h2.2c-.4 1.3-1 2.2-1.6 2.6m-3.4-2.6h2.2V14c-.2 0-.4 0-.5-.1-.7-.4-1.3-1.3-1.7-2.6M2 8.3h2.4q0 1.35.3 2.4h-2C2.3 10 2 9.2 2 8.3m5.2-6.2c.1-.1.3-.1.5-.1v2.7H5.5c.4-1.2 1-2.2 1.7-2.6m3.3 2.6H8.3V2c.2 0 .4 0 .6.1.7.4 1.2 1.4 1.6 2.6m.2.6c.2.7.3 1.6.3 2.4H8.3V5.3zm-3 0v2.4H5c0-.8.1-1.7.3-2.4zM4.4 7.7H2c0-.9.3-1.7.6-2.4h2.1c-.2.7-.2 1.6-.3 2.4m.6.6h2.7v2.4H5.3Q5.15 9.65 5 8.3m3.3 2.4V8.3H11q0 1.35-.3 2.4zm3.3-2.4H14c0 .9-.3 1.7-.7 2.4h-2q.3-1.05.3-2.4m0-.6c0-.8-.1-1.7-.3-2.4h2.1c.3.7.6 1.5.6 2.4zm1.4-3h-1.9c-.3-1-.7-1.8-1.1-2.4q1.95.75 3 2.4M6 2.3c-.5.6-.9 1.5-1.1 2.4H3q1.05-1.65 3-2.4m-3 9h1.9c.3.9.7 1.7 1.1 2.3-1.2-.4-2.3-1.2-3-2.3m7 2.3c.5-.6.8-1.4 1.1-2.3H13c-.7 1.1-1.7 1.9-3 2.3" />
  </svg>
));
SvgGlobe.displayName = 'Globe';
SvgGlobe.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgGlobe;
