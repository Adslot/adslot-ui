import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPlusComment = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M8.1 2c-3.9-.1-7 2.3-7.1 5.3 0 1 .3 2 1 2.9 1.1 1.4-.1 3.8-.1 3.8l3.5-1.5c.8.2 1.6.4 2.5.4 3.9.1 7-2.3 7.1-5.3S12 2.1 8.1 2M11 8H9v2H7V8H5V6h2V4h2v2h2z" />
  </svg>
));
SvgPlusComment.displayName = 'PlusComment';
SvgPlusComment.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPlusComment;
