import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMediaFormatDigitalOutOfHome = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="none"
      stroke="#5d5e5f"
      strokeMiterlimit={10}
      strokeWidth={0.785}
      d="M1.5 1.1h13.1c.4 0 .7.3.7.7v8.6c0 .4-.3.7-.7.7H1.5c-.4 0-.7-.3-.7-.7V1.8c0-.4.3-.7.7-.7zm5.1 10h2.7v3.8H6.6z"
    />
    <path fill="#5d5e5f" d="M4.2 3.3h-.9c-.3 0-.6-.2-.6-.5s.3-.6.6-.6h.9c.3 0 .6.3.6.6s-.3.5-.6.5" />
    <path fill="none" stroke="#5d5e5f" strokeMiterlimit={10} strokeWidth={0.312} d="M3.8 1.3v1.1" />
    <path fill="#5d5e5f" d="M7 3.3h-.9c-.3 0-.6-.3-.6-.6s.3-.6.6-.6H7c.3 0 .6.3.6.6 0 .4-.3.6-.6.6" />
    <path fill="none" stroke="#5d5e5f" strokeMiterlimit={10} strokeWidth={0.312} d="M6.6 1.3v1.1" />
    <path fill="#5d5e5f" d="M9.8 3.3H9c-.3 0-.6-.3-.6-.6s.3-.6.6-.6h.9c.3 0 .6.3.6.6-.1.4-.3.6-.7.6" />
    <path fill="none" stroke="#5d5e5f" strokeMiterlimit={10} strokeWidth={0.312} d="M9.4 1.3v1.1" />
    <path fill="#5d5e5f" d="M12.7 3.3h-.9c-.3 0-.6-.3-.6-.6s.3-.6.6-.6h.9c.3 0 .6.3.6.6 0 .4-.3.6-.6.6" />
    <path fill="none" stroke="#5d5e5f" strokeMiterlimit={10} strokeWidth={0.312} d="M12.2 1.3v1.1" />
    <path fill="none" stroke="#5d5e5f" strokeMiterlimit={10} strokeWidth={0.785} d="M4.2 14.9h7.6" />
  </svg>
));
SvgMediaFormatDigitalOutOfHome.displayName = 'MediaFormatDigitalOutOfHome';
SvgMediaFormatDigitalOutOfHome.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMediaFormatDigitalOutOfHome;
