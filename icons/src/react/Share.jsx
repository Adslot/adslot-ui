import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgShare = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    data-name="Group 20167"
    viewBox="0 0 17.173 14.302"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="currentColor"
      d="M17.146.272a.35.35 0 0 0-.34-.272h-3.933a.358.358 0 0 0 0 .715h3.144l-6.2 6.2a.358.358 0 0 0 .506.506l6.123-6.123v3a.358.358 0 1 0 .715 0v-3.8a.35.35 0 0 0-.015-.226"
      data-name="Path 4438"
    />
    <path
      fill="currentColor"
      d="M14.66 5.005a.357.357 0 0 0-.358.358v8.224H.715V2.855h11.084a.358.358 0 1 0 0-.715H.358A.357.357 0 0 0 0 2.498V13.94a.36.36 0 0 0 .358.358h14.3a.357.357 0 0 0 .358-.358V5.359a.357.357 0 0 0-.356-.354"
      data-name="Path 4439"
    />
  </svg>
));
SvgShare.displayName = 'Share';
SvgShare.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgShare;
