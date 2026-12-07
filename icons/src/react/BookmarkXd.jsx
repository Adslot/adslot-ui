import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBookmarkXd = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <defs>
      <clipPath id="bookmark-XD_svg__b">
        <path fill="#1c1d1f" d="M0 0h9.444v16H0z" data-name="Rectangle 581" />
      </clipPath>
      <clipPath id="bookmark-XD_svg__a">
        <path d="M0 0h16v16H0z" />
      </clipPath>
    </defs>
    <g clipPath="url(#bookmark-XD_svg__a)" data-name="Artboard – 1">
      <path fill="#fff" d="M0 0h16v16H0z" />
      <g clipPath="url(#bookmark-XD_svg__b)" data-name="Group 348" transform="translate(3.278)">
        <path
          fill="#1c1d1f"
          d="M9.1 0H.338A.34.34 0 0 0 0 .338v14.788a.93.93 0 0 0 .217.608.76.76 0 0 0 .571.266.85.85 0 0 0 .55-.217l3.348-3.3 3.429 3.322a.8.8 0 0 0 1.328-.662V.342A.34.34 0 0 0 9.108 0Zm-.333 15.125c0 .195-.165.2-.206.172l-3.644-3.531a.335.335 0 0 0-.471 0L.891 15.275c-.064.053-.122.063-.165.013a.25.25 0 0 1-.051-.164V.673h8.093Z"
          data-name="Path 8001"
        />
      </g>
    </g>
  </svg>
));
SvgBookmarkXd.displayName = 'BookmarkXd';
SvgBookmarkXd.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBookmarkXd;
