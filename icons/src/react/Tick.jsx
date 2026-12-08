import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgTick = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M14.5 2.1C10.4 4.6 7.3 7.9 6 9.5L2.7 6.9 1.2 8.1 7 14c1-2.5 4.1-7.5 8-11z" />
  </svg>
));
SvgTick.displayName = 'Tick';
SvgTick.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgTick;
