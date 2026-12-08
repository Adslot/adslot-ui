import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductAdserver = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path fill="none" d="M1.2 1.2h13.6v13.6H1.2z" />
    <path
      fill="currentColor"
      d="M12.1 9.4c.4 0 .8-.4.8-.8s-.4-.8-.8-.8-.8.4-.8.8.3.8.8.8m0-1c.1 0 .2.1.2.2s-.1.2-.2.2-.2-.1-.2-.2.1-.2.2-.2m0-4.3c.4 0 .8-.4.8-.8s-.4-.8-.8-.8-.8.4-.8.8.3.8.8.8m0-1c.1 0 .2.1.2.2s-.1.2-.2.2-.2-.1-.2-.2.1-.2.2-.2"
    />
    <path
      fill="currentColor"
      d="M14.2 6.5H1.8q-.3 0-.3.3v3.5q0 .3.3.3h12.4q.3 0 .3-.3V6.8c0-.1-.1-.3-.3-.3m-.3 3.6H2.1v-3h11.8zm.3-8.9H1.8q-.3 0-.3.3V5q0 .3.3.3h12.4q.3 0 .3-.3V1.5q0-.3-.3-.3m-.3 3.6H2.1v-3h11.8zM3 13.6H1.5q-.3 0-.3.3t.3.3H3q.3 0 .3-.3c0-.1-.2-.3-.3-.3m3.2 0H4.8q-.3 0-.3.3t.3.3h1.5q.3 0 .3-.3c-.1-.1-.2-.3-.4-.3m5.1.1H9.8q-.3 0-.3.3t.3.3h1.5q.3 0 .3-.3c0-.2-.2-.3-.3-.3m3.2 0H13q-.3 0-.3.3t.3.3h1.5q.3 0 .3-.3t-.3-.3m-6.2-.5v-1.6q0-.3-.3-.3c-.3 0-.3.1-.3.3v1.6c-.3.1-.5.4-.5.8s.4.8.8.8.8-.4.8-.8-.2-.7-.5-.8m-.3 1c-.1 0-.2-.1-.2-.2s.1-.2.2-.2.2.1.2.2-.1.2-.2.2"
    />
  </svg>
));
SvgProductAdserver.displayName = 'ProductAdserver';
SvgProductAdserver.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductAdserver;
