import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgVideoPlay = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M14.3 4.9v-.2c-.2-.5-.6-.8-1.2-.8h.1s-2.2-.3-5.1-.3-5.1.3-5.1.3c-.5 0-1 .4-1.2.8v.2c-.2.6-.3 1.7-.3 3.1s.1 2.5.2 3.1v.2c.2.5.6.8 1.2.8 0 0 2.2.3 5.1.3s5.1-.3 5.1-.3H13c.5 0 1-.4 1.2-.8v-.2c.1-.6.2-1.7.2-3.1.1-1.4 0-2.5-.1-3.1M9.9 8.3l-2.6 1.9c-.1 0-.1.1-.2.1H7c-.1-.1-.2-.3-.2-.4V6.1c0-.1.1-.2.2-.3s.2 0 .3 0l2.6 1.9c.1.1.2.2.2.3s-.1.2-.2.3" />
  </svg>
));
SvgVideoPlay.displayName = 'VideoPlay';
SvgVideoPlay.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgVideoPlay;
