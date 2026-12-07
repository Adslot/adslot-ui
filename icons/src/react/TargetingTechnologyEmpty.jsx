import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgTargetingTechnologyEmpty = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 55 55"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="#3e3e3f"
      d="M42.9 36.5c0 .9-.7 1.7-1.7 1.7H7.8c-.9 0-1.7-.7-1.7-1.7V13.1c0-.9.7-1.7 1.7-1.7h33.4c.9 0 1.7.7 1.7 1.7z"
    />
    <path fill="#e2e4e5" d="M19.5 38.2h10v4.3h-10z" />
    <path fill="#dadada" d="M32.9 43.3c0 .5-.4.8-.8.8H17c-.5 0-.8-.4-.8-.8 0-.5.4-.8.8-.8h15c.5-.1.9.3.9.8" />
    <path fill="#fff" d="M42.9 36.5v-5H6.2v5c0 .9.7 1.7 1.7 1.7h33.4c.8 0 1.6-.8 1.6-1.7" />
    <path
      fill="#cfd3d4"
      d="M24.5 37.2c-1.2 0-2.2-1-2.2-2.2s1-2.2 2.2-2.2 2.2 1 2.2 2.2c.1 1.2-1 2.2-2.2 2.2m0-3.4c-.6 0-1.1.5-1.1 1.1s.5 1.1 1.1 1.1 1.1-.5 1.1-1.1-.5-1.1-1.1-1.1"
    />
    <path fill="#5b5c5f" d="M6.2 13.1v18.4h11.3l20-20H7.8c-.9-.1-1.6.7-1.6 1.6" />
    <path
      fill="#fff"
      d="M48 42c0 1.1-.9 2.1-2.1 2.1h-8.3c-1.1 0-2.1-.9-2.1-2.1V24c0-1.1.9-2.1 2.1-2.1H46c1.1 0 2.1.9 2.1 2.1v18z"
    />
    <path fill="#3e3e3f" d="M36.2 26.1h11.1V40H36.2z" />
    <path fill="#cfd3d4" d="M44.6 24.3c0 .2-.2.3-.3.3h-3.5c-.2 0-.3-.2-.3-.3 0-.2.2-.3.3-.3h3.5c.1 0 .3.1.3.3" />
    <path fill="#fff" d="M41.1 41.3h1.4v1.4h-1.4z" />
    <path fill="#5b5c5f" d="M47.3 27.7v-1.6H36.2v12.7z" />
    <circle cx={39.4} cy={24.3} r={0.3} fill="#cfd3d4" />
    <circle cx={41.8} cy={42} r={1.4} fill="#cfd3d4" />
  </svg>
));
SvgTargetingTechnologyEmpty.displayName = 'TargetingTechnologyEmpty';
SvgTargetingTechnologyEmpty.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgTargetingTechnologyEmpty;
