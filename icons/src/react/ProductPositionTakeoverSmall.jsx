import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductPositionTakeoverSmall = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path fill="#ff837e" d="M1.8 4H14v9.6H1.8z" />
    <path fill="#fff" d="M12.5 13.7v-7c0-.2-.2-.3-.3-.3H3.9q-.3 0-.3.3v7z" />
    <path fill="#d3d3d3" d="M7.5 9.7H4.6c-.1 0-.2.1-.2.2v2.5c0 .1.1.2.2.2h2.9c.1 0 .2-.1.2-.2V9.9c0-.1-.1-.2-.2-.2" />
    <path
      fill="none"
      stroke="#d3d3d3"
      strokeLinecap="round"
      strokeMiterlimit={10}
      strokeWidth={0.546}
      d="M8.8 10.2h2.3m-2.3 1h2.3m-2.3 1.1h2.3"
    />
    <path fill="#d3d3d3" d="M4.7 8.9h6.5c.1 0 .3-.1.3-.3V7.5c0-.1-.1-.3-.3-.3H4.7c-.1 0-.3.1-.3.3v1.1q0 .3.3.3" />
    <path
      fill="currentColor"
      d="M14.1 2.1H1.9c-.1 0-.3.1-.3.3v11.2c0 .1.1.3.3.3h12.3c.1 0 .3-.1.3-.3V2.4c-.1-.1-.2-.3-.4-.3m-.2.6v1.1H2.1V2.7zM2.1 13.3v-9h11.7v9.1H2.1z"
    />
  </svg>
));
SvgProductPositionTakeoverSmall.displayName = 'ProductPositionTakeoverSmall';
SvgProductPositionTakeoverSmall.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductPositionTakeoverSmall;
