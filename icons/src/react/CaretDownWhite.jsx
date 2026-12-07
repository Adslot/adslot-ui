import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCaretDownWhite = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#fff"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M8.3 11.3 12 5.1c.1-.2.1-.4-.1-.5-.1 0-.1-.1-.2-.1H4.4c-.2 0-.4.1-.4.4v.2l3.6 6.2c.1.2.3.3.5.1.2 0 .2 0 .2-.1" />
  </svg>
));
SvgCaretDownWhite.displayName = 'CaretDownWhite';
SvgCaretDownWhite.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCaretDownWhite;
