import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgGridSquares = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 30 30"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M2.5 2.5h7v7h-7zm9 0h7v7h-7zm9 0h7v7h-7zm-18 9h7v7h-7zm9 0h7v7h-7zm9 0h7v7h-7zm-18 9h7v7h-7zm9 0h7v7h-7zm9 0h7v7h-7z" />
  </svg>
));
SvgGridSquares.displayName = 'GridSquares';
SvgGridSquares.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgGridSquares;
