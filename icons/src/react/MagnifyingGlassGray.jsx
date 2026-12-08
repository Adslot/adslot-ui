import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMagnifyingGlassGray = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="#d3d3d3" d="m13.8 12.1-3.5-3.5c-.4.6-.9 1.2-1.5 1.6l3.5 3.5c.3.3.9.3 1.3 0l.3-.3c.3-.3.3-.9-.1-1.3" />
    <path
      fill="#6d6e71"
      d="M10.2 6.1c0-2.2-1.8-4-4-4s-4 1.8-4 4 1.8 4 4 4c2.2.1 4-1.8 4-4M6.1 9.2C4.4 9.2 3 7.8 3 6.1S4.4 3 6.1 3s3.1 1.4 3.1 3.1-1.4 3.1-3.1 3.1"
    />
  </svg>
));
SvgMagnifyingGlassGray.displayName = 'MagnifyingGlassGray';
SvgMagnifyingGlassGray.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMagnifyingGlassGray;
