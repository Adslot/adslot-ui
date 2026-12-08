import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgUploadImg = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="none" d="M0 0h16v16H0z" />
    <path fill="none" d="M15 1v14H1V1z" />
    <path
      fill="currentColor"
      d="M5.3 3.8 7 2.1v6.1q0 .3.3.3t.3-.3V2.1l1.7 1.7c.1.1.1.1.2.1s.2 0 .2-.1c.1-.1.1-.3 0-.5L7.6 1.1 7.5 1h-.1c-.1 0-.2 0-.2.1L4.9 3.4c-.1.1-.1.3 0 .5.1 0 .3 0 .4-.1m-.2 7.7c0 1.2 1 2.2 2.2 2.2s2.2-1 2.2-2.2-1-2.2-2.2-2.2c-1.2-.1-2.2.9-2.2 2.2m3.8 0c0 .9-.7 1.6-1.6 1.6s-1.6-.7-1.6-1.6.7-1.6 1.6-1.6 1.6.7 1.6 1.6"
    />
    <path
      fill="currentColor"
      d="M13.4 9.2c0-.6-.4-1.2-1.3-1.2H9.6c-.1-.5-.3-1-.9-1.2-.2-.1-.3 0-.4.2s0 .3.2.4c.2 0 .4.2.5.9 0 .2.2.3.3.3h2.9c.5 0 .6.4.6.6v4.6c0 .5-.6.6-.7.6H3.8c-.2 0-.4-.1-.5-.2-.1-.2-.1-.4-.1-.5V9.5c0-.7.5-.9.7-.9h1.6q.3 0 .3-.3c0-.8.2-.9.4-.9.1-.1.2-.3.2-.4-.1-.2-.3-.3-.4-.2-.6.1-.8.6-.8 1.2H3.9c-.6 0-1.3.5-1.3 1.5v4.1c0 .1 0 .6.3.9.2.3.6.4 1 .4h8.3c.4 0 1.3-.3 1.3-1.2z"
    />
    <path
      fill="currentColor"
      d="M11.4 10.4c.1-.1.1-.1.1-.2s0-.2-.1-.2c-.1-.1-.3-.1-.4 0s-.1.1-.1.2 0 .2.1.2c.1.1.1.1.2.1 0 0 .1 0 .2-.1"
    />
  </svg>
));
SvgUploadImg.displayName = 'UploadImg';
SvgUploadImg.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgUploadImg;
