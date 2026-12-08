import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgSponsorshipPackage = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="currentColor"
      d="M3.4 10.2h1.2q.3 0 .3-.3c0-.3-.2-.3-.3-.3H3.4q-.3 0-.3.3c0 .3.1.3.3.3m3.4.6H3.4q-.3 0-.3.3c0 .3.1.3.3.3h3.5q.3 0 .3-.3c0-.3-.2-.3-.4-.3m0 1.2H3.4q-.3 0-.3.3c0 .3.1.3.3.3h3.5q.3 0 .3-.3c0-.3-.2-.3-.4-.3"
    />
    <path
      fill="currentColor"
      d="m15.2 4.7-2-3.4c-.1-.2-.2-.3-.4-.3H3.2c-.2 0-.3.1-.4.3l-2 3.4v.1c0 .1-.1.1-.1.2v9.5c0 .3.2.5.5.5h13.6c.3 0 .5-.2.5-.5V5c0-.1 0-.2-.1-.3m-.9 9.3H1.7V5.5H6v-1H2.1L3.5 2h3.6l-.5 2.5v4.2h2.8V4.5L9 2h3.5l1.4 2.4h-3.8v1h4.2z"
    />
  </svg>
));
SvgSponsorshipPackage.displayName = 'SponsorshipPackage';
SvgSponsorshipPackage.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgSponsorshipPackage;
