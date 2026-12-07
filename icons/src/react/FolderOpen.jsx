import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgFolderOpen = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 50 50"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M3 4C1.355 4 0 5.355 0 7v36.906a1 1 0 0 0 .063.688C.343 45.957 1.563 47 3 47h39c1.492 0 2.719-1.125 2.938-2.562.007-.063.027-.126.03-.188v-.062L45 44.03V44l4.969-26.812.031-.094V17c0-1.645-1.355-3-3-3v-3c0-1.645-1.355-3-3-3H18.031c.004.004-.008 0-.031 0a2 2 0 0 1-.281-.281c-.246-.282-.532-.75-.844-1.25s-.648-1.032-1.062-1.5C15.398 4.5 14.82 4 14 4Zm0 2h11c-.062 0 .066 0 .313.281.246.282.53.75.843 1.25s.656 1.032 1.063 1.5c.406.469.96.969 1.781.969h26c.563 0 1 .438 1 1v3H8c-1.574 0-2.828 1.266-2.937 2.813H5.03L5 17 2 33.188V7c0-.562.438-1 1-1m5 10h39c.563 0 1 .438 1 1l-4.906 26.531-.032.063q-.018.06-.03.125-.019.06-.032.125v.094c-.016.05-.023.101-.031.156-.004.031.004.062 0 .093a1 1 0 0 0 0 .126A1 1 0 0 1 42 45H3c-.562 0-1-.437-1-1l4.969-26.812.031-.094V17c0-.562.438-1 1-1" />
  </svg>
));
SvgFolderOpen.displayName = 'FolderOpen';
SvgFolderOpen.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgFolderOpen;
