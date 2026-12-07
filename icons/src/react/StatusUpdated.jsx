import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgStatusUpdated = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m10.9 5.4-4.1 5.2-1.7-2"
    />
    <path fill="#fff" d="M8 14.7c-3.7 0-6.6-3-6.6-6.7s3-6.6 6.6-6.6 6.7 3 6.7 6.6-3 6.7-6.7 6.7" />
    <path
      fill="currentColor"
      d="M8 1.7c3.5 0 6.3 2.8 6.3 6.3s-2.8 6.3-6.3 6.3S1.7 11.5 1.7 8 4.5 1.7 8 1.7M8 1C4.1 1 1 4.1 1 8s3.1 7 7 7 7-3.1 7-7-3.1-7-7-7"
    />
    <path
      fill="currentColor"
      d="M4.1 10.1v1.7c0 .1 0 .2.1.3s.2.1.3.1h1.7c.1 0 .2 0 .3-.1l5.8-5.8c.1-.1.1-.4 0-.5L10.6 4c-.1-.1-.4-.1-.5 0L8.9 5.1 4.2 9.8c0 .1-.1.2-.1.3m6.2-5.4 1.2 1.2-.7.7-1.1-1.2zm-5.4 5.5 4.3-4.3 1.2 1.2L6 11.4H4.8zm0 0"
    />
  </svg>
));
SvgStatusUpdated.displayName = 'StatusUpdated';
SvgStatusUpdated.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgStatusUpdated;
