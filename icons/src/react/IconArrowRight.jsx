import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgIconArrowRight = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="#006dcc"
      d="M14.7 7.3 10 2.6q-.6-.6-1.2 0c-.6.6-.4 1 0 1.4L12 7.2H1.8c-.4-.1-.8.3-.8.8s.4.9.8.9h10.1l-3.3 3.3q-.6.6 0 1.2c.2.2.4.4.7.4s.6-.2.7-.4l4.8-4.8c.3-.3.3-.9-.1-1.3"
    />
    <path fill="none" d="M0 0h16v16H0z" />
    <path fill="none" d="M1 1h14v14H1z" />
  </svg>
));
SvgIconArrowRight.displayName = 'IconArrowRight';
SvgIconArrowRight.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgIconArrowRight;
