import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgIconArrowLeft = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M1.3 8.7 6 13.4q.6.6 1.2 0c.4-.4.4-1 0-1.4L4 8.8h10.2c.4.1.8-.3.8-.8s-.4-.9-.8-.9H4.1l3.3-3.3q.6-.6 0-1.2c-.2-.2-.4-.4-.7-.4s-.6.2-.7.4L1.2 7.4c-.3.3-.3.9.1 1.3"
    />
    <path fill="none" d="M0 0h16v16H0z" />
    <path fill="none" d="M1 1h14v14H1z" />
  </svg>
));
SvgIconArrowLeft.displayName = 'IconArrowLeft';
SvgIconArrowLeft.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgIconArrowLeft;
