import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgFolder = React.forwardRef(({ className, size = 16, ...props }, ref) => (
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
    <path d="M5 4C3.354 4 2 5.356 2 7v36c0 1.644 1.354 3 3 3h40c1.645 0 3-1.355 3-3V11c0-1.645-1.355-3-3-3H18c.087 0-.031 0-.275-.281s-.546-.75-.86-1.25c-.314-.501-.643-1.036-1.058-1.506S14.819 4 14 4zm0 2h9c-.06 0 .061.007.309.287.247.28.548.745.86 1.244.314.5.637 1.032 1.044 1.5.406.469.966.969 1.787.969h27c.563 0 1 .437 1 1v2.188A3 3 0 0 0 45 13H5c-.352 0-.685.074-1 .188V7c0-.564.436-1 1-1m0 9h40c.565 0 1 .435 1 1v27c0 .563-.437 1-1 1H5c-.564 0-1-.436-1-1V16c0-.565.435-1 1-1" />
  </svg>
));
SvgFolder.displayName = 'Folder';
SvgFolder.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgFolder;
