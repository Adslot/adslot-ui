import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMediaFormatEmail = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M10.9 8.6h1.9c.3 0 .5-.2.5-.5V5.5c0-.3-.2-.5-.5-.5h-1.9c-.3 0-.5.2-.5.5v2.6c0 .3.2.5.5.5m.1-3h1.7V8H11zM3 11h4q.3 0 .3-.3t-.3-.3H3q-.3 0-.3.3c0 .2.2.3.3.3m0-1.8h4q.3 0 .3-.3T7 8.6H3q-.3 0-.3.3c0 .2.2.3.3.3m0-1.8h1.7q.3 0 .3-.3c0-.3-.1-.3-.3-.3H3q-.3 0-.3.3c0 .1.2.3.3.3" />
    <path d="M14.8 3.3H1.2q-.3 0-.3.3v8.9q0 .3.3.3h13.6q.3 0 .3-.3V3.6c0-.2-.2-.3-.3-.3m-.2 8.8H1.5V3.9h13z" />
  </svg>
));
SvgMediaFormatEmail.displayName = 'MediaFormatEmail';
SvgMediaFormatEmail.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMediaFormatEmail;
