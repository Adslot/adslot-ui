import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductPositionInterstitial = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M96.5 6.3h-93C1.6 6.3 0 7.9 0 9.8v80.4c0 1.9 1.6 3.5 3.5 3.5h93.1c1.9 0 3.5-1.6 3.5-3.5V9.8c-.1-1.9-1.7-3.5-3.6-3.5m-3.4 80.5H6.9V26.7H93v60.1z" />
    <path
      fill="currentColor"
      stroke="#fff"
      strokeMiterlimit={10}
      strokeWidth={0.023}
      d="M16.8 77.4h67c1.1 0 2-.9 2-2V39.8c0-1.1-.9-2-2-2h-67c-1.1 0-2 .9-2 2v35.6c0 1.1.9 2 2 2z"
    />
    <path fill="#fff" d="m81.3 41.8-1.1 1.1-1.1-1.1-.7.7 1.1 1.1-1.1 1.1.7.7 1.1-1.1 1.1 1.1.7-.7-1.1-1.1 1.1-1.1z" />
  </svg>
));
SvgProductPositionInterstitial.displayName = 'ProductPositionInterstitial';
SvgProductPositionInterstitial.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductPositionInterstitial;
