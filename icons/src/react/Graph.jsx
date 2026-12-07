import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgGraph = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M8 14h3V6H8zm4 0h3V2h-3zm-8 0h3v-4H4zm-4 0h3v-1H0z" />
  </svg>
));
SvgGraph.displayName = 'Graph';
SvgGraph.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgGraph;
