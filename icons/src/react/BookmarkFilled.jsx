import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBookmarkFilled = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 12.163 20.607"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g data-name="Group 20133">
      <path
        d="M11.728 0H.435A.435.435 0 0 0 0 .435v19.051a1.2 1.2 0 0 0 .279.783.98.98 0 0 0 .736.339 1.1 1.1 0 0 0 .709-.28l4.313-4.252 4.417 4.279a1.08 1.08 0 0 0 .68.252 1.07 1.07 0 0 0 1.029-1.123V.436A.435.435 0 0 0 11.728 0"
        data-name="Path 11691"
      />
    </g>
  </svg>
));
SvgBookmarkFilled.displayName = 'BookmarkFilled';
SvgBookmarkFilled.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBookmarkFilled;
