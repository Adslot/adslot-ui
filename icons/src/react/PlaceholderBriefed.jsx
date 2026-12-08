import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPlaceholderBriefed = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M20 14.8c0-2.7 2.1-4.8 4.8-4.8H60l20 16.8v58.4c0 2.7-2.1 4.8-4.8 4.8H24.8c-2.7 0-4.8-2.1-4.8-4.8z" />
    <path fill="#fff" d="M60 10.1v12c0 2.7 2.1 4.8 4.8 4.8H80z" />
    <path fill="#00b7a4" d="m45.1 68.7-4.5 4.4v-6.6" />
    <path fill="#fff" d="m70 35.8-14.7 38-14.7-7.3v6.6l-5.3-10.7-8-5.3" />
    <path fill="#ecf0f1" d="m35.3 62.4 5.3 10.7v-6.6L70 35.8" />
  </svg>
));
SvgPlaceholderBriefed.displayName = 'PlaceholderBriefed';
SvgPlaceholderBriefed.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPlaceholderBriefed;
