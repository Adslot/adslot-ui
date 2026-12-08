import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCircledX = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 18 17.999"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g fill="currentColor">
      <path d="M12.767 5.231a.38.38 0 0 0-.535 0L9 8.463 5.768 5.231a.379.379 0 1 0-.535.536l3.232 3.231-3.232 3.232a.379.379 0 0 0 .268.647.38.38 0 0 0 .267-.111L9 9.534l3.232 3.232a.379.379 0 0 0 .535-.535L9.535 8.999l3.232-3.231a.38.38 0 0 0 0-.537" />
      <path d="M8.999 0a9 9 0 1 0 9 9 9.01 9.01 0 0 0-9-9m0 17.241a8.242 8.242 0 1 1 8.244-8.243 8.25 8.25 0 0 1-8.244 8.243" />
    </g>
  </svg>
));
SvgCircledX.displayName = 'CircledX';
SvgCircledX.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCircledX;
