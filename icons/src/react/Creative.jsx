import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCreative = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M7.7 9.4 5 6.4 3.1 10v1h9.3c-1.2-1-3.7-3.3-3.7-3.3zM11 7.2c.5 0 .9-.4.9-.9s-.4-.9-.9-.9-.9.4-.9.9c-.1.5.3.9.9.9M1 3v10h14V3zm13 1v8H2V4z" />
  </svg>
));
SvgCreative.displayName = 'Creative';
SvgCreative.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCreative;
