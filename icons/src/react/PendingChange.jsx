import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPendingChange = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 8"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <circle cx={4} cy={4} r={4} fill="#f7931e" />
  </svg>
));
SvgPendingChange.displayName = 'PendingChange';
SvgPendingChange.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPendingChange;
