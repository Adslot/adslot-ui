import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductPositionPatfSmall = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="none" d="M0 0h16v16H0z" />
    <path fill="none" d="M1 1h14v14H1z" />
    <path
      fill="currentColor"
      d="M14.3 2.2H2.1c-.1 0-.3.1-.3.3v11.1c0 .1.1.3.3.3h12.2c.1 0 .3-.1.3-.3V2.5q-.15-.3-.3-.3m-.3.5v1.1H2.4V2.7zM2.4 13.3v-9H14v9z"
    />
    <path
      fill="#d3d3d3"
      d="M12.7 5.6H9c-.1 0-.3.1-.3.3V12c0 .1.1.3.3.3h3.7c.1 0 .3-.1.3-.3V5.8c-.1-.1-.2-.2-.3-.2m-.3 6.2H9.2V6.1h3.2z"
    />
    <path
      fill="none"
      stroke="#d3d3d3"
      strokeLinecap="round"
      strokeMiterlimit={10}
      strokeWidth={0.528}
      d="M3.6 5.8h3.9m-3.9 1h3.9M3.6 8.9h3.9m-3.9 1h3.9M3.6 11h3.9m-3.9 1h3.9"
    />
    <path fill="#ff837e" d="M13 7.8v-2c0-.1-.1-.3-.3-.3H9c-.1 0-.3.1-.3.3v2z" />
    <path fill="none" stroke="#ff837e" strokeLinecap="round" strokeMiterlimit={10} strokeWidth={0.528} d="M1 7.8h14" />
  </svg>
));
SvgProductPositionPatfSmall.displayName = 'ProductPositionPatfSmall';
SvgProductPositionPatfSmall.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductPositionPatfSmall;
