import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAdserverGam = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 40.2 40.2"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="none" d="M.1.1h40.2v40H.1z" />
    <path fill="none" d="M3.2 3.1h34v34h-34z" />
    <path
      fill="#f9bc15"
      d="M36.2 22.3 22.4 36.2c-1.3 1.3-3.3 1.3-4.6 0s-1.3-3.3 0-4.6l13.9-13.9c1.3-1.3 3.3-1.3 4.6 0 1.2 1.3 1.2 3.3-.1 4.6M24.8 10.9l-6.9 6.9 4.6 4.6 6.9-6.9c1.3-1.3 1.3-3.3 0-4.6s-3.3-1.3-4.6 0"
    />
    <path
      fill="#5079bc"
      d="m15.5 29.3 6.9-6.9-4.6-4.6-6.9 6.9c-1.3 1.3-1.3 3.3 0 4.6s3.4 1.3 4.6 0m7.1-20.7L8.7 22.5c-1.3 1.3-3.3 1.3-4.6 0s-1.3-3.3 0-4.6L18 4c1.3-1.3 3.3-1.3 4.6 0 1.2 1.3 1.2 3.4 0 4.6"
    />
    <circle cx={20.1} cy={33.9} r={3.2} fill="#36a852" />
    <circle cx={20.2} cy={20.1} r={3.2} fill="#36a852" />
    <circle cx={20.3} cy={6.3} r={3.2} fill="#36a852" />
  </svg>
));
SvgAdserverGam.displayName = 'AdserverGam';
SvgAdserverGam.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAdserverGam;
