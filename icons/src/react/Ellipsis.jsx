import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgEllipsis = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 23 5"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <circle cx={2.5} cy={2.5} r={2.5} />
    <circle cx={11.5} cy={2.5} r={2.5} />
    <circle cx={20.5} cy={2.5} r={2.5} />
  </svg>
));
SvgEllipsis.displayName = 'Ellipsis';
SvgEllipsis.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgEllipsis;
