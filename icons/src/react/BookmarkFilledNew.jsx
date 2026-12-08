import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgBookmarkFilledNew = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="none"
      d="M12.34 0H3.57c-.18 0-.34.15-.34.34v14.79c0 .22.07.44.22.61.14.17.35.26.57.26.2 0 .4-.08.55-.22l3.35-3.3 3.43 3.32c.15.12.33.19.53.2.46-.02.82-.4.8-.86V.34c0-.19-.15-.34-.34-.34"
    />
    <path
      fill="none"
      d="M3.57 0h8.77c.19 0 .34.15.34.34v14.79c0 .49-.35.87-.8.87-.19 0-.37-.07-.53-.2l-3.43-3.32-3.35 3.3c-.18.15-.36.22-.55.22-.22 0-.43-.1-.57-.26a.95.95 0 0 1-.22-.61V.34c0-.19.16-.34.34-.34"
    />
  </svg>
));
SvgBookmarkFilledNew.displayName = 'BookmarkFilledNew';
SvgBookmarkFilledNew.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgBookmarkFilledNew;
