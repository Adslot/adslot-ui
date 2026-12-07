import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPreviewScreenshot = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path
      fill="currentColor"
      d="M11.2 3.9H4.8q-.3 0-.3.3v7.6q0 .3.3.3h6.4q.3 0 .3-.3V4.2q0-.3-.3-.3m-.3 7.6H5.1v-7h5.8zM3 4.5q-.3 0-.3.3v6.4q0 .3.3.3t.3-.3V4.8q0-.3-.3-.3m-1.7.6q-.3 0-.3.3v5.3q0 .3.3.3t.3-.3V5.4c0-.2-.2-.3-.3-.3M13 4.5q-.3 0-.3.3v6.4q0 .3.3.3t.3-.3V4.8c0-.2-.2-.3-.3-.3m1.7.6q-.3 0-.3.3v5.3q0 .3.3.3t.3-.3V5.4q0-.3-.3-.3"
    />
    <path fill="none" d="M0 0h16v16H0z" />
    <path fill="none" d="M15 1v14H1V1z" />
  </svg>
));
SvgPreviewScreenshot.displayName = 'PreviewScreenshot';
SvgPreviewScreenshot.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPreviewScreenshot;
