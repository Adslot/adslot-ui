import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgReporting = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="#d3d3d3" d="M14.1 13.5H2c-.3 0-.5.2-.5.5s.2.5.5.5h12.1c.3 0 .5-.2.5-.5s-.3-.5-.5-.5" />
    <path
      fill="#6d6e71"
      d="M3.6 12.7h1.8q.3 0 .3-.3V9.1q0-.3-.3-.3H3.6q-.3 0-.3.3v3.4c0 .1.1.2.3.2m3.5-2.4q-.3 0-.3.3v1.8q0 .3.3.3h1.8q.3 0 .3-.3v-1.8q0-.3-.3-.3zm3.5-3.4q-.3 0-.3.3v5.3q0 .3.3.3h1.8q.3 0 .3-.3V7.1q0-.3-.3-.3h-1.8z"
    />
    <path
      fill="#d3d3d3"
      d="m4.3 5.6 3.1 2.5c.1.1.2.1.2.1.1 0 .2 0 .3-.1l4-4.6.7.5c.1 0 .1.1.2.1h.1c.1-.1.1-.2.1-.3l.1-1.9c0-.1 0-.2-.1-.2-.1-.1-.2-.1-.2-.1l-1.8.5c-.1 0-.2.1-.2.2s0 .2.1.3l.5.4-3.8 4.4-2.9-2.3c-.1-.2-.3-.1-.5 0-.1.2-.1.4.1.5"
    />
  </svg>
));
SvgReporting.displayName = 'Reporting';
SvgReporting.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgReporting;
