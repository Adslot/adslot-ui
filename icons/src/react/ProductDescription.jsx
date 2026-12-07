import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductDescription = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      <path d="M13.5.7h-11C1.5.7.8 1.5.8 2.4v11.1c0 1 .8 1.7 1.7 1.7h11.1c1 0 1.7-.8 1.7-1.7v-11c0-1-.8-1.8-1.8-1.8m1.2 12.8c0 .6-.5 1.1-1.1 1.1H2.5c-.6 0-1.1-.5-1.1-1.1v-11c0-.6.5-1.1 1.1-1.1h11.1c.6 0 1.1.5 1.1 1.1z" />
      <path d="M11.9 3.8H4.1q-.3 0-.3.3t.3.3H12q.3 0 .3-.3c-.1-.2-.2-.3-.4-.3m0 2.4H4.1q-.3 0-.3.3t.3.3H12q.3 0 .3-.3c-.1-.2-.2-.3-.4-.3m0 2.4H4.1q-.3 0-.3.3t.3.3H12q.3 0 .3-.3c-.1-.2-.2-.3-.4-.3m0 2.4H4.1q-.3 0-.3.3t.3.3H12q.3 0 .3-.3c-.1-.1-.2-.3-.4-.3" />
    </g>
  </svg>
));
SvgProductDescription.displayName = 'ProductDescription';
SvgProductDescription.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductDescription;
