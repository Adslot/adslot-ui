import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBookmark = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      <g fill="none" data-name="Path 11691">
        <path d="M11.728 0H.435A.435.435 0 0 0 0 .435v19.051a1.2 1.2 0 0 0 .279.783.98.98 0 0 0 .736.339 1.1 1.1 0 0 0 .709-.28l4.313-4.252 4.417 4.279a1.08 1.08 0 0 0 .68.252 1.07 1.07 0 0 0 1.029-1.123V.436A.435.435 0 0 0 11.728 0" />
        <path
          fill="currentColor"
          d="M.85.85v18.636a.35.35 0 0 0 .068.222c.027.031.064.05.097.05q.056 0 .145-.068l4.872-4.802 4.978 4.823a.22.22 0 0 0 .124.047c.1 0 .179-.12.179-.274V.85zM.435 0h11.293c.24 0 .435.194.435.435v19.05c0 .629-.452 1.123-1.03 1.123a1.08 1.08 0 0 1-.68-.253l-4.416-4.279-4.313 4.252c-.237.194-.47.28-.709.28a.98.98 0 0 1-.736-.34A1.2 1.2 0 0 1 0 19.487V.436C0 .193.195 0 .435 0"
        />
      </g>
    </g>
  </svg>
));
SvgBookmark.displayName = 'Bookmark';
SvgBookmark.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBookmark;
