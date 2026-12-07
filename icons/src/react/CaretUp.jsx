import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCaretUp = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#5bb75b"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="m7.7 4.7-3.6 6.2c-.1.2-.1.4.1.5.1 0 .1.1.2.1h7.2c.2 0 .4-.2.4-.4 0-.1 0-.1-.1-.2L8.3 4.7c-.1-.2-.3-.3-.5-.2-.1.1-.1.1-.1.2" />
  </svg>
));
SvgCaretUp.displayName = 'CaretUp';
SvgCaretUp.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCaretUp;
