import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgIconApply = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M6.2 13c-.3 0-.6-.1-.8-.3L2.7 9.6c-.4-.4-.3-1 .1-1.4s1-.3 1.4.1l1.9 2.2 5.6-7.1c.3-.4 1-.5 1.4-.2s.5 1 .2 1.4l-6.3 8c-.2.3-.5.4-.8.4" />
  </svg>
));
SvgIconApply.displayName = 'IconApply';
SvgIconApply.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgIconApply;
