import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAdFormatMasterCompanion = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g fill="#6d6e71">
      <path d="M15 1.4H1c-.3 0-.5.3-.5.6v12c0 .3.2.5.5.5h14c.3 0 .5-.2.5-.5V2c0-.3-.2-.6-.5-.6M1.5 13.5V3.4h12.9v10.1z" />
      <path d="M4.2 4.8H2.8q-.3 0-.3.3v6.8q0 .3.3.3h1.4q.3 0 .3-.3V5.1c0-.2-.2-.3-.3-.3m9 0h-1.4q-.3 0-.3.3v6.8q0 .3.3.3h1.4q.3 0 .3-.3V5.1c0-.2-.2-.3-.3-.3m-2.9 0H5.6q-.3 0-.3.3v6.8q0 .3.3.3h4.6q.3 0 .3-.3V5.1c.1-.2-.1-.3-.2-.3m-.4 6.8H6V5.4h4v6.2z" />
    </g>
  </svg>
));
SvgAdFormatMasterCompanion.displayName = 'AdFormatMasterCompanion';
SvgAdFormatMasterCompanion.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAdFormatMasterCompanion;
