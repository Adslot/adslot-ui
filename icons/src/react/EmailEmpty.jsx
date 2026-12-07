import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgEmailEmpty = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="none" d="M0 0h16v16H0z" />
    <path
      fill="currentColor"
      d="M11 8.6h2c.3 0 .5-.2.5-.5V5.4c0-.3-.2-.5-.5-.5h-2c-.3 0-.5.2-.5.5v2.7c0 .3.2.5.5.5m.1-3.1h1.8V8h-1.8zm-8.3 5.6H7q.3 0 .3-.3c0-.3-.1-.3-.3-.3H2.8q-.3 0-.3.3c0 .3.2.3.3.3m0-1.9H7q.3 0 .3-.3T7 8.6H2.8q-.3 0-.3.3c0 .2.2.3.3.3m0-1.8h1.8q.3 0 .3-.3t-.3-.3H2.8q-.3 0-.3.3c0 .1.2.3.3.3"
    />
    <path
      fill="currentColor"
      d="M15.1 3.1H.9q-.3 0-.3.3v9.2q0 .3.3.3H15q.3 0 .3-.3V3.4c.1-.2-.1-.3-.2-.3m-.3 9.2H1.2V3.7h13.5v8.6z"
    />
  </svg>
));
SvgEmailEmpty.displayName = 'EmailEmpty';
SvgEmailEmpty.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgEmailEmpty;
