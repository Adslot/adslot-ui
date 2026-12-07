import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAdserverDetailed = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M52.8 73.6h-4.6v10.7H11.1v4.6h78.7v-4.6h-37zm18.8-61.7H29.3c-.3 0-.6.1-.9.4L13 28.5c-.7.8-.2 2 .9 2H87c1 0 1.6-1.2.9-2L72.4 12.2c-.2-.2-.5-.3-.8-.3m18.9 56.5c0 1.6-1.8 3-4 3h-72c-2.2 0-4-1.3-4-3v-12c0-1.6 1.8-3 4-3h72c2.2 0 4 1.3 4 3zm0-20.8c0 1.6-1.8 3-4 3h-72c-2.2 0-4-1.3-4-3v-12c0-1.6 1.8-3 4-3h72c2.2 0 4 1.3 4 3z" />
    <circle cx={41.5} cy={62.5} r={3} fill="#fa5655" />
    <circle cx={80.9} cy={62.5} r={3} fill="#fff" />
    <circle cx={31.5} cy={62.5} r={3} fill="#f99134" />
    <circle cx={21.5} cy={62.5} r={3} fill="#facb1b" />
    <circle cx={41.5} cy={41.7} r={3} fill="#fa5655" />
    <circle cx={80.9} cy={41.7} r={3} fill="#fff" />
    <circle cx={31.5} cy={41.7} r={3} fill="#f99134" />
    <circle cx={21.5} cy={41.7} r={3} fill="#facb1b" />
  </svg>
));
SvgAdserverDetailed.displayName = 'AdserverDetailed';
SvgAdserverDetailed.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAdserverDetailed;
