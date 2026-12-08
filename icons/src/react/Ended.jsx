import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgEnded = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M3 3h10v10H3z" />
  </svg>
));
SvgEnded.displayName = 'Ended';
SvgEnded.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgEnded;
