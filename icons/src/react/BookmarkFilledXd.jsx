import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBookmarkFilledXd = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
      <clipPath id="bookmark-filled-XD_svg__b">
        <path fill="#1c1d1f" d="M0 0h9.444v16H0z" data-name="Rectangle 583" />
      </clipPath>
      <clipPath id="bookmark-filled-XD_svg__a">
        <path d="M0 0h16v16H0z" />
      </clipPath>
    </defs>
    <g clipPath="url(#bookmark-filled-XD_svg__a)" data-name="Artboard – 2">
      <path fill="#fff" d="M0 0h16v16H0z" />
      <g data-name="Group 349">
        <g clipPath="url(#bookmark-filled-XD_svg__b)" data-name="Group 350" transform="translate(3)">
          <path
            fill="#1c1d1f"
            d="M9.1 0H.338A.34.34 0 0 0 0 .338v14.788a.92.92 0 0 0 .217.607.76.76 0 0 0 .572.267.86.86 0 0 0 .55-.217l3.347-3.3 3.429 3.322a.8.8 0 0 0 1.328-.662V.341A.34.34 0 0 0 9.108 0Z"
            data-name="Path 8002"
          />
        </g>
      </g>
    </g>
  </svg>
));
SvgBookmarkFilledXd.displayName = 'BookmarkFilledXd';
SvgBookmarkFilledXd.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBookmarkFilledXd;
