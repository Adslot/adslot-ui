import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMediaFormatDisplay = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <g fill="#5d5e5f">
      <path d="M14.7 1.6H1.3q-.3 0-.3.3v12.2q0 .3.3.3h13.4q.3 0 .3-.3V1.9q0-.3-.3-.3m-.3.6v1.2H1.6V2.2zM1.6 13.8V3.9h12.8v9.9z" />
      <path d="M4.2 5.7H3c-.1 0-.3.1-.3.3v6.4q0 .3.3.3h1.2q.3 0 .3-.3V6c0-.2-.2-.3-.3-.3m-.3 6.4h-.6V6.3h.6zm9-6.4h-1.2q-.3 0-.3.3v6.4q0 .3.3.3h1.2q.3 0 .3-.3V6q0-.3-.3-.3m-.3 6.4H12V6.3h.6zM10 5.7H5.9c-.1 0-.3.1-.3.3v6.4q0 .3.3.3H10q.3 0 .3-.3V6q0-.3-.3-.3m-.3 6.4H6.2V6.3h3.5z" />
    </g>
  </svg>
));
SvgMediaFormatDisplay.displayName = 'MediaFormatDisplay';
SvgMediaFormatDisplay.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMediaFormatDisplay;
