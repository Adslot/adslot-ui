import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMagnifier = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M10.1 9c.7-.9 1.1-1.9 1.1-3.1C11.2 3.1 8.9.8 6.1.8S1 3.1 1 5.9 3.3 11 6.1 11c1.2 0 2.2-.4 3.1-1.1l4.9 4.9c.1.1.3.2.4.2.2 0 .3-.1.4-.2.2-.2.2-.6 0-.8zM2.3 5.9C2.3 3.8 4 2 6.1 2S10 3.8 10 5.9 8.3 9.8 6.2 9.8 2.3 8.1 2.3 5.9"
    />
  </svg>
));
SvgMagnifier.displayName = 'Magnifier';
SvgMagnifier.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMagnifier;
