import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBarChart = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 55 55"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      stroke="#76c8b3"
      strokeMiterlimit={10}
      strokeWidth={3}
      d="M1.5 0v21.26m5.39-16.4v16.4m5.39-12.41v12.41m5.4-20.14v20.14"
    />
  </svg>
));
SvgBarChart.displayName = 'BarChart';
SvgBarChart.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBarChart;
