import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAdserver = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M1 5v3h14V5zm2 2H2V6h1zm2 0H4V6h1zm2 0H6V6h1zm6.4.1c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.2.6-.6.6M8 12v2H1v1h14v-1H8zm3.4-11H4.6L1.9 4h12.3zM1 12h14V9H1zm12.4-2.2c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6M6 10h1v1H6zm-2 0h1v1H4zm-2 0h1v1H2z" />
  </svg>
));
SvgAdserver.displayName = 'Adserver';
SvgAdserver.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAdserver;
