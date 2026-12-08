import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMediaKit = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="#fff" d="M12.5 6c0-3.3 2.7-6 6-6h44l25 21v73c0 3.3-2.7 6-6 6h-63c-3.3 0-6-2.7-6-6z" />
    <path fill="#cfd3d4" d="M62.5 0v15c0 3.3 2.7 6 6 6h19z" />
    <path
      fill="#efc94c"
      d="M52.1 79.6c0 6.3 5.1 11.5 11.5 11.5s12.1-5.2 11.5-11.5c-.6-6.4-5.6-11.5-11.5-11.5-6.3.1-11.5 5.2-11.5 11.5"
    />
    <path fill="#ef7247" d="M52.1 79.6c0 6.3 5.1 11.5 11.5 11.5 4.8 0 8.9-3 10.6-7.2L53 75.1c-.5 1.4-.9 2.9-.9 4.5" />
    <path fill="#47c4b7" d="M52.1 79.6c0 4 2.1 7.6 5.3 9.6l6.2-9.8L53 75.1q-.9 2.1-.9 4.5" />
    <path fill="#4faac9" d="m53.1 75.1 10.5 4.4V68.2c-4.7 0-8.8 2.8-10.5 6.9" />
    <path
      fill="#47c4b7"
      d="M68.3 28.8H74v29.3h-5.7zm-10.4 3.5h5.7v25.8h-5.7zm-10.8 2.4h5.7v23.4h-5.7zm-10.7 2.6h5.7v20.8h-5.7zm-10.7 6.5h5.7v14.3h-5.7z"
    />
    <path fill="#cfd3d4" d="M24.9 72h14.3v1.4H24.9zm0 7.4h14.3v1.4H24.9zm0 7.4h14.3v1.4H24.9z" />
    <circle cx={44.4} cy={72.7} r={2.1} fill="#cfd3d4" />
    <circle cx={44.4} cy={80.1} r={2.1} fill="#cfd3d4" />
    <circle cx={44.4} cy={87.5} r={2.1} fill="#cfd3d4" />
  </svg>
));
SvgMediaKit.displayName = 'MediaKit';
SvgMediaKit.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMediaKit;
