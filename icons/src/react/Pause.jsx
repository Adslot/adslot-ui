import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPause = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M4.8 13.7c-.8 0-1.5-.7-1.5-1.5V3.8c0-.8.7-1.5 1.5-1.5s1.4.7 1.4 1.5v8.4c0 .8-.6 1.5-1.4 1.5m6.4 0c-.8 0-1.5-.7-1.5-1.5V3.8c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v8.4c.1.8-.6 1.5-1.5 1.5"
    />
    <path fill="none" d="M0 0h16v16H0z" />
  </svg>
));
SvgPause.displayName = 'Pause';
SvgPause.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPause;
