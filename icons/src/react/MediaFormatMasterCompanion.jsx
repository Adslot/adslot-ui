import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMediaFormatMasterCompanion = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <g fill="#5d5e5f">
      <path d="M14.7 1.6H1.3q-.3 0-.3.3v12.2q0 .3.3.3h13.4q.3 0 .3-.3V1.9q0-.3-.3-.3m-.3.6v1.2H1.6V2.2zM1.6 13.8V3.9h12.8v9.9z" />
      <path d="M12.7 9.9H3q-.3 0-.3.3V12q0 .3.3.3h9.6q.3 0 .3-.3v-1.8c.1-.2-.1-.3-.2-.3m-.3 1.8H3.3v-1.3h9.1zM7.2 8.8H2.9c-.1 0-.2-.1-.2-.2v-.3c0-.1.1-.2.2-.2h4.3c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2m0-1.5H2.9c-.1 0-.2-.1-.2-.2v-.3c0-.1.1-.2.2-.2h4.3c.1 0 .2.1.2.2v.3c0 .2-.1.2-.2.2m0-1.4H2.9c-.1 0-.2-.1-.2-.2v-.3c0-.1.1-.2.2-.2h4.3c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2m5.6 2.9H8.5c-.1 0-.2-.1-.2-.2v-.3c0-.1.1-.2.2-.2h4.3c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2m0-1.5H8.5c-.1 0-.2-.1-.2-.2v-.3c0-.1.1-.2.2-.2h4.3c.1 0 .2.1.2.2v.3c0 .2-.1.2-.2.2m0-1.4H8.5c-.1 0-.2-.1-.2-.2v-.3c0-.1.1-.2.2-.2h4.3c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2" />
    </g>
  </svg>
));
SvgMediaFormatMasterCompanion.displayName = 'MediaFormatMasterCompanion';
SvgMediaFormatMasterCompanion.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMediaFormatMasterCompanion;
