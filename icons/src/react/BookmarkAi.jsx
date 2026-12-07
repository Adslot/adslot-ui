import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBookmarkAi = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      fill="#1c1d1f"
      d="M12.424.046h-8.8c-.2 0-.3.2-.3.3v14.8c0 .2.1.4.2.6s.4.3.6.3.4-.1.6-.2l3.3-3.3 3.4 3.3c.1.1.3.2.5.2.5 0 .8-.4.8-.9V.346c0-.2-.2-.3-.3-.3m-.4 15.1c0 .2-.2.2-.2.2l-3.6-3.5c-.1-.1-.3-.1-.5 0l-3.6 3.5c-.1.1-.1.1-.2 0 0 0-.1-.1-.1-.2V.646h8.1z"
    />
  </svg>
));
SvgBookmarkAi.displayName = 'BookmarkAi';
SvgBookmarkAi.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBookmarkAi;
