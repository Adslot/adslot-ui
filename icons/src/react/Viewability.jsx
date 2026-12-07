import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgViewability = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="#231f20" d="M8 6.1C7 6.1 6.1 7 6.1 8S7 9.9 8 9.9 9.9 9 9.9 8 9 6.1 8 6.1" />
    <path
      fill="#231f20"
      d="M15 7.7c-1.4-2.8-4.1-4.6-7-4.6S2.5 4.9 1 7.7L.9 8l.1.3c1.4 2.8 4.1 4.6 7 4.6s5.5-1.8 7-4.6l.1-.3zm-7 4c-2.3 0-4.5-1.4-5.8-3.7C3.5 5.7 5.7 4.3 8 4.3s4.5 1.4 5.8 3.7c-1.3 2.3-3.5 3.7-5.8 3.7"
    />
  </svg>
));
SvgViewability.displayName = 'Viewability';
SvgViewability.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgViewability;
