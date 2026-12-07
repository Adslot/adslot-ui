import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgInternal = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M5.9 10.1c.9.3 1.4-.1 1.4-.1q.15-.15 0-.3l-1.9-1c-.1-.1-.2 0-.2.1s-.2 1 .7 1.3m4.2 0c.9-.3.7-1.3.7-1.3 0-.1-.1-.2-.2-.1L8.8 9.8q-.15.15 0 .3c-.1 0 .4.4 1.3 0" />
    <path d="M15 6.8h-2.3c-.1-.4-.2-.9-.3-1.3-.4-2-.8-4.2-2.4-4.2-.6 0-1 .3-1.3.5-.2.2-.4.4-.7.4s-.5-.2-.8-.4-.7-.5-1.3-.5c-1.6 0-2 2.1-2.4 4.2-.1.4-.2.8-.3 1.3H1c-.3 0-.5.2-.5.4s.2.5.5.5h2.2v2.2c0 2.6 2.2 4.8 4.8 4.8s4.8-2.2 4.8-4.8V7.7H15c.3 0 .5-.2.5-.5s-.2-.4-.5-.4M4.4 5.6C4.7 4 5 2.2 5.9 2.2c.3 0 .5.1.8.3.2.3.6.6 1.3.6s1.1-.3 1.4-.5.4-.3.8-.3c.8 0 1.2 1.7 1.5 3.4.1.4.1.8.2 1.1H4.2c.1-.4.1-.8.2-1.2m7.5 4.3c0 2.1-1.7 3.9-3.9 3.9S4.1 12 4.1 9.9V7.7h7.7v2.2z" />
  </svg>
));
SvgInternal.displayName = 'Internal';
SvgInternal.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgInternal;
