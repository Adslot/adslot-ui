import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPlusSign = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M14.5 7H9V1.5c0-.6-.4-1-1-1s-1 .5-1 1V7H1.5c-.6 0-1 .5-1 1 0 .3.1.5.3.7s.4.3.7.3H7v5.5c0 .6.4 1 1 1 .3 0 .5-.1.7-.3s.3-.4.3-.7V9h5.5c.3 0 .5-.1.7-.3s.3-.4.3-.7c0-.6-.4-1-1-1"
    />
  </svg>
));
SvgPlusSign.displayName = 'PlusSign';
SvgPlusSign.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPlusSign;
