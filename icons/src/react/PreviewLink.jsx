import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPreviewLink = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path d="M3 9c-.9-.5-1.4-1.4-1.4-2.4 0-1.4 1.2-2.7 2.6-2.7H9c1.4 0 2.6 1.2 2.6 2.6 0 1.5-1.2 2.6-2.6 2.6H5.1q-.3 0-.3.3t.3.3H9c1.7 0 3.2-1.5 3.2-3.2 0-1.8-1.4-3.2-3.2-3.2H4.2C2.5 3.3 1 4.8 1 6.6c0 1.2.7 2.4 1.7 2.9.1.1.3 0 .4-.1.1-.2 0-.4-.1-.4" />
    <path d="M13.2 6.6c-.1-.1-.3 0-.4.1s0 .3.1.4c.9.4 1.4 1.3 1.4 2.4 0 1.4-1.2 2.6-2.6 2.6H7c-1.4 0-2.6-1.2-2.6-2.6C4.5 8 5.6 6.8 7 6.8h3.9q.3 0 .3-.3t-.3-.3H7c-1.7 0-3.2 1.5-3.2 3.2 0 1.8 1.4 3.2 3.2 3.2h4.7c1.7 0 3.2-1.5 3.2-3.2.1-1.2-.6-2.3-1.7-2.8" />
  </svg>
));
SvgPreviewLink.displayName = 'PreviewLink';
SvgPreviewLink.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPreviewLink;
