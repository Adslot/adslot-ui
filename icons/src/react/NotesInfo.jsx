import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgNotesInfo = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="#fff" d="M2.6 2.1h11v12.4h-11z" />
    <path
      fill="currentColor"
      d="M13.4 2.1h-1.9v-.6q0-.3-.3-.3t-.3.3V2H8.3v-.5q0-.3-.3-.3t-.3.3V2H5.2v-.5q0-.3-.3-.3t-.3.3V2h-2q-.3 0-.3.3v12.1q0 .3.3.3h10.7q.3 0 .3-.3v-12c0-.2-.1-.3-.2-.3m-.3 12.1H2.9V2.7h1.7v.8c-.3.1-.6.4-.6.8 0 .5.4.9.9.9s.9-.4.9-.9c0-.4-.3-.8-.7-.9v-.7h2.5v.8c-.2.1-.5.4-.5.8 0 .5.4.9.9.9.5.1 1-.3 1-.9 0-.4-.3-.8-.7-.9v-.7h2.5v.8c-.4.1-.7.5-.7.9 0 .5.4.9.9.9s.9-.4.9-.9c0-.4-.3-.8-.7-.9v-.8h1.7v11.5zM4.7 4.1c0 .1.1.1.2.1s.2-.1.2-.1c.1.1.1.2.1.3 0 .2-.2.4-.4.4s-.3-.3-.3-.5c0-.1.1-.2.2-.2m3.1 0c0 .1.1.1.2.1s.2-.1.2-.1c.1.1.1.2.1.3 0 .2-.2.4-.4.4s-.4-.2-.4-.4c.2-.2.2-.3.3-.3m3.1 0c0 .1.1.1.2.1s.2-.1.2-.1c.1.1.1.2.1.3 0 .2-.2.4-.4.4s-.4-.2-.4-.4c.2-.2.2-.3.3-.3"
    />
    <path
      fill="currentColor"
      d="M11.1 7.5H7.3c-.2 0-.3.1-.3.2q0 .3.3.3h3.8q.3 0 .3-.3c0-.1-.1-.2-.3-.2m-5-.6H4.9c-.1 0-.3.1-.3.2v1.2q0 .3.3.3H6q.3 0 .3-.3V7.1c0-.1-.1-.2-.2-.2M5.8 8h-.6v-.6h.6zm5.3 1.7H7.3q-.3 0-.3.3t.3.3h3.8q.3 0 .3-.3t-.3-.3m0 2.3H7.3c-.2 0-.3.1-.3.2q0 .3.3.3h3.8q.3 0 .3-.3c0-.1-.1-.2-.3-.2m-5-2.9H4.9q-.3 0-.3.3v1.2q0 .3.3.3H6q.3 0 .3-.3V9.4c0-.2-.1-.3-.2-.3m-.3 1.2h-.6v-.6h.6zm.3 1.1H4.9q-.3 0-.3.3v1.2q0 .3.3.3H6q.3 0 .3-.3v-1.2c0-.2-.1-.3-.2-.3m-.3 1.1h-.6v-.6h.6z"
    />
  </svg>
));
SvgNotesInfo.displayName = 'NotesInfo';
SvgNotesInfo.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgNotesInfo;
