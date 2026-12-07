import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPlacement = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M15.4 1.4H.6Q0 1.4 0 2v12.3c0 .3.2.5.6.5h14.9c.3 0 .6-.2.6-.5V2c-.1-.4-.3-.6-.7-.6M1.1 13.7V3.4h13.7v10.3z" />
    <path d="M13.6 4.8H2.4q-.3 0-.3.3v1.2q0 .3.3.3h11.3q.3 0 .3-.3V5.1c-.1-.2-.2-.3-.4-.3M7.2 7.5H2.3q-.3 0-.3.3v4.3c0 .1.2.2.3.2h4.9q.3 0 .3-.3V7.7c0-.1-.2-.2-.3-.2m-.3 4.3H2.6V8.2h4.2v3.6zm6.7-4.3H8.8q-.3 0-.3.3v4.3q0 .3.3.3h4.9q.3 0 .3-.3V7.7c-.1-.1-.2-.2-.4-.2m-.2 4.3H9.1V8.2h4.2v3.6z" />
  </svg>
));
SvgPlacement.displayName = 'Placement';
SvgPlacement.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPlacement;
