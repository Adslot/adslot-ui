import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAdunitSize = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="currentColor" d="M14.7 1H1.3Q1 1 1 1.3v13.4q0 .3.3.3h13.4q.3 0 .3-.3V1.3q0-.3-.3-.3" />
    <path
      fill="#fff"
      d="M3.5 12.6h3.3q.3 0 .3-.3c0-.3-.1-.2-.3-.2H4.3l7.8-7.8v2.5q0 .3.3.3t.3-.3V3.5c0-.1-.1-.1-.2-.2H9.2c-.2 0-.3.2-.3.3s.1.3.3.3h2.5l-7.8 7.8V9.2q0-.3-.3-.3c-.1 0-.3.1-.3.3v3.3c.1.1.1.1.2.1"
    />
  </svg>
));
SvgAdunitSize.displayName = 'AdunitSize';
SvgAdunitSize.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAdunitSize;
