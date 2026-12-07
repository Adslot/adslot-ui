import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgCircledTick = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      <path d="M8.999 0a9 9 0 1 0 9 9 9.01 9.01 0 0 0-9-9m0 17.241a8.242 8.242 0 1 1 8.244-8.243 8.25 8.25 0 0 1-8.244 8.243" />
      <path d="m12.887 5.399-5.116 6.4-2.217-2.773a.379.379 0 0 0-.592.473l2.514 3.143a.38.38 0 0 0 .592 0l5.411-6.766a.379.379 0 0 0-.592-.473Z" />
    </g>
  </svg>
));
SvgCircledTick.displayName = 'CircledTick';
SvgCircledTick.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgCircledTick;
