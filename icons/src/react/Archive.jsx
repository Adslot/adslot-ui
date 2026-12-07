import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgArchive = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M12.6 1H3.4c-.3 0-.5.2-.5.5v13c0 .3.2.5.5.5h9.2c.3 0 .5-.2.5-.5v-13c0-.3-.2-.5-.5-.5m-.5 13H3.9V2h8.3v12z" />
    <path d="M4.9 13.3h6.2q.3 0 .3-.3V8.6q0-.3-.3-.3H4.9q-.3 0-.3.3V13c0 .2.2.3.3.3m2.5-4.4h1.2v.3H7.4zm-2.2 0h1.6v.6q0 .3.3.3h1.8q.3 0 .3-.3v-.6h1.6v3.8H5.2zm-.3-1.2h6.2q.3 0 .3-.3V3q0-.3-.3-.3H4.9c-.1 0-.3.1-.3.3v4.4c0 .1.2.3.3.3m2.5-4.4h1.2v.3H7.4zm-2.2 0h1.6v.6c0 .1.2.3.3.3h1.8c.1 0 .3-.2.3-.3v-.6h1.6v3.8H5.2z" />
  </svg>
));
SvgArchive.displayName = 'Archive';
SvgArchive.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgArchive;
