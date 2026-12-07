import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCaretLeft = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="m5.2 8.5 4.7 3.4q.3.15.6 0c.2-.1.3-.3.3-.5V4.5c0-.2-.1-.4-.3-.5h-.2c-.1 0-.2 0-.3.1L5.3 7.5c-.1.1-.2.3-.2.5-.1.2 0 .4.1.5" />
  </svg>
));
SvgCaretLeft.displayName = 'CaretLeft';
SvgCaretLeft.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCaretLeft;
