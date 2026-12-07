import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductPositionBtfSmall = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M14.3 2.2H2.1c-.1 0-.3.1-.3.2v11.1c0 .1.1.3.3.3h12.1c.1 0 .3-.1.3-.3V2.4c0-.1-.1-.2-.2-.2m-.3.5v1.1H2.4V2.7zM2.4 13.3v-9H14v9z"
    />
    <path fill="#ff837e" d="M7.4 8.6H3.7c-.1 0-.3.1-.3.3V12c0 .1.1.3.3.3h3.7c.1 0 .3-.1.3-.3V8.9q-.15-.3-.3-.3" />
    <path
      fill="none"
      stroke="#d3d3d3"
      strokeLinecap="round"
      strokeMiterlimit={10}
      strokeWidth={0.528}
      d="M9.1 5.6h3.8M9.1 6.7h3.8M9.1 8.8h3.8m-3.8 1h3.8m-3.8 1.1h3.8m-3.8 1h3.8M3.4 5.6h3.8M3.4 6.7h3.8"
    />
    <path
      fill="none"
      stroke="#ff837e"
      strokeLinecap="round"
      strokeMiterlimit={10}
      strokeWidth={0.528}
      d="M1.2 7.8h14"
    />
  </svg>
));
SvgProductPositionBtfSmall.displayName = 'ProductPositionBtfSmall';
SvgProductPositionBtfSmall.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductPositionBtfSmall;
