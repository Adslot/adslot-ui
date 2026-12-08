import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgPlaceholderEmptyMediaSchedule = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#4794ae"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M20 14.8c0-2.7 2.1-4.8 4.8-4.8H60l20 16.8v58.4c0 2.7-2.1 4.8-4.8 4.8H24.8c-2.7 0-4.8-2.1-4.8-4.8z" />
    <path
      fill="#fff"
      d="M60 10.1v12c0 2.7 2.1 4.8 4.8 4.8H80zm1.1 38.5h-9.7v-9.7c0-.8-.6-1.4-1.4-1.4s-1.4.6-1.4 1.4v9.7h-9.7c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4h9.7v9.7c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4v-9.7h9.7c.8 0 1.4-.6 1.4-1.4s-.7-1.4-1.4-1.4"
    />
  </svg>
));
SvgPlaceholderEmptyMediaSchedule.displayName = 'PlaceholderEmptyMediaSchedule';
SvgPlaceholderEmptyMediaSchedule.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgPlaceholderEmptyMediaSchedule;
