import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMagnifyingGlassInverse = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#4794ae"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <circle cx={6.1} cy={6.2} r={5.1} />
    <circle cx={6.1} cy={6.2} r={4.1} fill="#b1d3f0" />
    <path
      d="M14.7 13.2 12 10.5l-.4.4L10 9.4c-.2.3-.4.5-.7.7l1.6 1.5-.4.4 2.7 2.7c.4.4 1 .4 1.4 0 .5-.5.5-1.1.1-1.5"
      opacity={0.8}
    />
  </svg>
));
SvgMagnifyingGlassInverse.displayName = 'MagnifyingGlassInverse';
SvgMagnifyingGlassInverse.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMagnifyingGlassInverse;
