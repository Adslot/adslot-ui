import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAdunit = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="currentColor"
      d="M3.2 7.5q.3 0 .3-.3v-1q0-.3-.3-.3c-.3 0-.3.1-.3.3V7c0 .3.1.5.3.5m0-2.7q.3 0 .3-.3v-1q0-.3-.3-.3c-.2 0-.3.2-.3.3v.8c0 .3.1.5.3.5m0-2.7q.3 0 .3-.3v-.2h.1q.3 0 .3-.3c0-.3-.2-.3-.4-.3h-.3q-.3 0-.3.3v.4c0 .2.1.4.3.4m4.2-.5h.8q.3 0 .3-.3c0-.3-.2-.3-.4-.3h-.7q-.3 0-.3.3c-.1.2.1.3.3.3m2.2 0h.8q.3 0 .3-.3c0-.3-.2-.3-.4-.3h-.7q-.3 0-.3.3c0 .3.1.3.3.3m-4.5 0h.8q.3 0 .3-.3C6.2 1 6 1 5.8 1h-.7q-.3 0-.3.3c0 .3.1.3.3.3m7.5-.6h-.8q-.3 0-.3.3c0 .3.1.3.3.3h.8q.3 0 .3-.3c0-.3-.1-.3-.3-.3m2 0h-.4q-.3 0-.3.3c0 .3.1.3.3.3h.1v.1q0 .3.3.3t.3-.3v-.4q-.15-.3-.3-.3m0 7.5q-.3 0-.3.3v.8q0 .3.3.3t.3-.3v-.8c-.1-.1-.2-.3-.3-.3m0-2.6q-.3 0-.3.3V7q0 .3.3.3t.3-.3v-.8q-.15-.3-.3-.3m0-2.7q-.3 0-.3.3v.8q0 .3.3.3t.3-.3v-.8c-.1-.1-.2-.3-.3-.3m0 8q-.3 0-.3.3v.1h-.1q-.3 0-.3.3t.3.3h.4q.3 0 .3-.3v-.4q-.15-.3-.3-.3m-2 .4h-.8q-.3 0-.3.3t.3.3h.8q.3 0 .3-.3t-.3-.3m-2.3 0h-.7q-.3 0-.3.3t.3.3h.8q.3 0 .3-.3c-.1-.2-.2-.3-.4-.3m-2-3.5h-7c-.1 0-.2.1-.2.1v6.6c0 .1.1.1.2.1h7c.1 0 .2-.1.2-.1V8.3c-.1-.1-.1-.2-.2-.2m4.5-4.5c0-.1-.1-.1-.2-.1h-2.1c-.1 0-.2.1-.2.2s.1.2.2.2h1.7L8.9 7.1q-.15.15 0 .3c.1 0 .1.1.1.1s.1 0 .1-.1l3.3-3.3v1.6c0 .1.1.2.2.2s.2-.1.2-.2v-2c.1 0 .1-.1 0-.1"
    />
    <path fill="none" d="M0 0h16v16H0z" />
  </svg>
));
SvgAdunit.displayName = 'Adunit';
SvgAdunit.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAdunit;
