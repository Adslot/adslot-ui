import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCommission = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="#6d6e71"
      d="M6.5 6.6c0-.5-.4-.9-.8-.9s-.8.4-.8.9.4.9.8.9.8-.4.8-.9m-1.1 0c0-.2.1-.4.3-.4.1 0 .3.2.3.4s-.2.4-.3.4c-.2 0-.3-.2-.3-.4m3.2 3.7c.4 0 .8-.4.8-.9s-.4-.9-.8-.9-.7.4-.7.9.3.9.7.9m0-1.3c.2 0 .3.2.3.4s-.1.4-.3.4-.3-.2-.3-.4.2-.4.3-.4m-2.9 1.3c.1 0 .1 0 .2-.1l3-4.1c0-.1 0-.2-.1-.3s-.3-.1-.4 0l-3 4.1c-.1.1-.1.3.1.3.1.1.1.1.2.1"
    />
    <path
      fill="#6d6e71"
      d="M15.4 5.6c-.1-.1-.2-.2-.3-.2h-1.6c-.4-1-1-1.9-1.9-2.6-1.2-1-2.7-1.6-4.3-1.6h-.6C5 1.5 3.4 2.3 2.2 3.7S.5 6.8.7 8.6s1 3.4 2.4 4.5c1.4 1.2 3.1 1.7 4.9 1.6 1.7-.1 3.3-1 4.5-2.3.3-.3.3-.9-.1-1.2-.3-.3-.9-.3-1.2.1-.9 1-2.1 1.6-3.4 1.7s-2.6-.3-3.7-1.2c-1-.9-1.7-2.1-1.8-3.4s.3-2.6 1.2-3.6S5.6 3.1 6.9 3s2.6.3 3.7 1.2c.4.3.8.8 1.1 1.2h-1.3c-.1 0-.3.1-.3.2-.1.1 0 .3 0 .4l2.4 3.3c.1.1.2.1.3.1s.2-.1.3-.1L15.4 6c.1-.1.1-.2 0-.4"
    />
  </svg>
));
SvgCommission.displayName = 'Commission';
SvgCommission.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCommission;
