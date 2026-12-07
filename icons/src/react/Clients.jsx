import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgClients = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M15.1 13.1c-1.3-1.3-4.8-2.6-4.9-2.6h-.1c-.2 0-.3.2-.3.3s.1.3.3.3c.4.2 3.5 1.4 4.7 2.5v1H9.6q-.3 0-.3.3c0 .3.1.3.3.3h5.1c.3 0 .6-.3.6-.6v-1c0-.2-.1-.3-.2-.5m-8.7 1.5h-5v-1c1.2-1.1 4.3-2.3 4.7-2.5.1 0 .3-.1.3-.3s-.2-.4-.4-.3c-.1.1-3.6 1.3-4.9 2.6-.1.1-.2.3-.2.4v1c0 .3.3.6.6.6h5.1q.3 0 .3-.3c0-.3-.3-.2-.5-.2m-2-8.4c.1.3.3.6.6.7.1.7.5 1.5 1 2.1 0 .9 0 1 .1 1 .1.1.2.2.3.2h.1c.1-.1.2-.2.2-.4v-1c0-.1 0-.2-.1-.2-.6-.5-1-1.3-1-2 0-.2-.2-.3-.3-.3-.2 0-.3-.2-.3-.2s0-.2.1-.3.2-.2.2-.4c-.1-.3-.2-.6-.2-1 0-1.7 1.3-3 2.8-3 1.6 0 2.8 1.4 2.8 3 0 .3-.1.7-.2 1 0 .1 0 .3.2.4.3 0 .3.2.3.3 0 0-.1.2-.2.2q-.3 0-.3.3c-.1.8-.4 1.5-1 2.1-.1 0-.1.1-.1.2v.9c0 .1 0 .3.2.4s.3 0 .4-.1V9c.5-.6.9-1.3 1-2.1q.45-.15.6-.6c.1-.3 0-.6-.2-.8.1-.3.1-.6.1-1 0-2-1.5-3.6-3.4-3.6S4.7 2.5 4.7 4.5c0 .3 0 .6.1 1-.3.1-.4.4-.4.7"
    />
    <path
      fill="currentColor"
      d="M9 12.7c.6-1.1.5-1.4.4-1.5q0-.15-.3-.3-.6-.3-1.2-.3c-.7 0-1.1.3-1.2.3-.4.3-.3.9.2 1.8.1.1.2.2.3.2.4-.1.9-.1 1.3 0 .3 0 .4 0 .5-.2m-1.5-.4c-.3-.6-.3-.8-.3-.9 0 0 .3-.2.8-.2.3 0 .6.1.9.2 0 .1 0 .4-.3.9-.4-.1-.8-.1-1.1 0m1 .9c-.2 0-.3.2-.3.3l.2 1.5q0 .3.3.3c.2 0 .3-.2.3-.3l-.2-1.5q0-.3-.3-.3m-1 0q-.3 0-.3.3L7 14.9q0 .3.3.3t.3-.3l.2-1.4c0-.2-.2-.3-.3-.3"
    />
  </svg>
));
SvgClients.displayName = 'Clients';
SvgClients.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgClients;
