import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgFilterThin = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      d="M14.579 6.28c0-.9-.7-1.7-1.6-1.9v-3.1q0-.3-.3-.3t-.3.3v3.1c-.9.2-1.6.9-1.6 1.9 0 .9.7 1.7 1.6 1.9v6.9q0 .3.3.3t.3-.3v-6.9c.9-.2 1.6-1 1.6-1.9m-1.9 1.3c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3m-9-5.6v-.7q0-.3-.3-.3t-.3.3v.7c-.9.2-1.6.9-1.6 1.9 0 .9.7 1.7 1.6 1.9v9.3q0 .3.3.3t.3-.3v-9.3c.9-.2 1.6-.9 1.6-1.9s-.7-1.8-1.6-1.9m-.3 3.1c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3c-.1.8-.6 1.3-1.3 1.3m4.9 4.4v-8.2q0-.3-.3-.3t-.3.3v8.2c-.9.2-1.6.9-1.6 1.9 0 .9.7 1.7 1.6 1.9v1.9q0 .3.3.3t.3-.3v-1.9c.9-.2 1.6-.9 1.6-1.9s-.7-1.8-1.6-1.9m-.3 3.1c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3"
    />
  </svg>
));
SvgFilterThin.displayName = 'FilterThin';
SvgFilterThin.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgFilterThin;
