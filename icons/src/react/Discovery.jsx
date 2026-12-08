import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDiscovery = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      <path d="M8.1.7C4 .7.7 4 .7 8c0 4.1 3.3 7.4 7.4 7.4s7.4-3.3 7.4-7.4C15.4 4 12.1.7 8.1.7m0 14.1a6.7 6.7 0 1 1 6.7-6.7c0 3.6-3 6.7-6.7 6.7" />
      <path d="M9 8.5c.4-.5.6-1 .6-1.6 0-1.5-1.2-2.7-2.7-2.7S4.2 5.4 4.2 6.9s1.2 2.7 2.7 2.7c.6 0 1.2-.2 1.6-.6l2.6 2.6c.1.1.1.1.2.1s.2 0 .2-.1c.1-.1.1-.3 0-.4zM4.9 6.8c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.8-2-2" />
    </g>
  </svg>
));
SvgDiscovery.displayName = 'Discovery';
SvgDiscovery.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDiscovery;
