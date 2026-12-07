import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProduct = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g fill="currentColor">
      <path d="M15 1.2H1q-.3 0-.3.3v12.7q0 .3.3.3h14q.3 0 .3-.3V1.5c0-.1-.2-.3-.3-.3m-.3.6V3H1.3V1.8zM1.3 14V3.7h13.3V14z" />
      <path d="M4.7 5.5H2.8q-.3 0-.3.3v6.7q0 .3.3.3h1.8q.3 0 .3-.3V5.8c.1-.2-.1-.3-.2-.3m-.4 6.6H3.1v-6h1.2zm8.8-6.6H6.5q-.3 0-.3.3v6.7q0 .3.3.3h6.7q.3 0 .3-.3V5.8c-.1-.2-.2-.3-.4-.3m-.3 6.6h-6v-6h6.1v6z" />
    </g>
  </svg>
));
SvgProduct.displayName = 'Product';
SvgProduct.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProduct;
