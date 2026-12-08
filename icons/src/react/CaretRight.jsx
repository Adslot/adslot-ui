import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCaretRight = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path d="M10.7 7.5 6 4.1q-.3-.15-.6 0c-.3.15-.3.3-.3.5v6.9c0 .2.1.4.3.5h.2c.1 0 .2 0 .3-.1l4.7-3.4c.1-.1.2-.3.2-.5.1-.2 0-.4-.1-.5" />
  </svg>
));
SvgCaretRight.displayName = 'CaretRight';
SvgCaretRight.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCaretRight;
