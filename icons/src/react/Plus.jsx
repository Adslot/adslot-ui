import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPlus = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M8 2c-.3 0-.6.3-.6.6v4.8H2.6c-.3 0-.6.3-.6.6s.3.6.6.6h4.8v4.8c0 .3.3.6.6.6.2 0 .3-.1.4-.2s.2-.3.2-.4V8.6h4.8c.2 0 .3-.1.4-.2s.2-.2.2-.4c0-.3-.3-.6-.6-.6H8.6V2.6c0-.3-.3-.6-.6-.6" />
  </svg>
));
SvgPlus.displayName = 'Plus';
SvgPlus.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPlus;
