import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCancel = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M12 3 8 7 4 3H3v1l4 4-4 4v1h1l4-4 4 4h1v-1L9 8l4-4V3z" />
  </svg>
));
SvgCancel.displayName = 'Cancel';
SvgCancel.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCancel;
