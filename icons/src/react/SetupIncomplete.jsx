import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgSetupIncomplete = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 17 17"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="#ababab"
      d="M4.3 9.3c-.2 0-.4-.3-.4-.5 0-.3.2-.5.5-.5h8.3c.3 0 .5.2.5.5 0 .1-.1.2-.1.3-.1.1-.2.1-.3.1z"
    />
    <path
      fill="#ababab"
      d="M8.5 16.5c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8m0-15c-3.9 0-7 3.1-7 7s3.1 7 7 7 7-3.1 7-7-3.2-7-7-7"
    />
  </svg>
));
SvgSetupIncomplete.displayName = 'SetupIncomplete';
SvgSetupIncomplete.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgSetupIncomplete;
