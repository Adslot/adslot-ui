import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAttention = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M8 1 .5 14h15zm.8 10.9H7.2v-1.5h1.6zM8.4 10h-.8L7 6.1V4h2v2.1z" />
  </svg>
));
SvgAttention.displayName = 'Attention';
SvgAttention.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAttention;
