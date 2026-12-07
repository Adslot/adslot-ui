import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgChecklist = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M20 14.8c0-2.7 2.1-4.8 4.8-4.8H60l20 16.8v58.4c0 2.7-2.1 4.8-4.8 4.8H24.8c-2.7 0-4.8-2.1-4.8-4.8z" />
    <path
      fill="#dbf0f2"
      d="M60 10v12c0 2.7 2.1 4.8 4.8 4.8H80zm8.8 27.5c0 .7-.6 1.2-1.2 1.2H48.8c-.7 0-1.2-.6-1.2-1.2 0-.7.6-1.2 1.2-1.2h18.8c.6-.1 1.2.5 1.2 1.2m-7.6 6.2c0 .7-.6 1.2-1.2 1.2H48.8c-.7 0-1.2-.6-1.2-1.2 0-.7.6-1.2 1.2-1.2H60c.7 0 1.2.6 1.2 1.2m7.6 10c0 .7-.6 1.2-1.2 1.2H48.8c-.7 0-1.2-.6-1.2-1.2 0-.7.6-1.2 1.2-1.2h18.8c.6 0 1.2.6 1.2 1.2M61.2 60c0 .7-.6 1.2-1.2 1.2H48.8c-.7 0-1.2-.6-1.2-1.2 0-.7.6-1.2 1.2-1.2H60c.7-.1 1.2.5 1.2 1.2m7.6 10c0 .7-.6 1.2-1.2 1.2H48.8c-.7 0-1.2-.6-1.2-1.2 0-.7.6-1.2 1.2-1.2h18.8c.6-.1 1.2.5 1.2 1.2m-7.6 6.2c0 .7-.6 1.2-1.2 1.2H48.8c-.7 0-1.2-.6-1.2-1.2 0-.7.6-1.2 1.2-1.2H60c.7 0 1.2.6 1.2 1.2m-26.1-30-4.7-4.7c-.5-.5-.5-1.3 0-1.8s1.3-.5 1.8 0l2.8 2.8 5.4-6.4c.4-.5 1.2-.6 1.8-.2.5.4.6 1.2.2 1.8zm0 16.3-4.7-4.7c-.5-.5-.5-1.3 0-1.8s1.3-.5 1.8 0l2.8 2.8 5.4-6.4c.4-.5 1.2-.6 1.8-.2.5.4.6 1.2.2 1.8zm0 16.2L30.4 74c-.5-.5-.5-1.3 0-1.8s1.3-.5 1.8 0L35 75l5.4-6.4c.4-.5 1.2-.6 1.8-.2.5.4.6 1.2.2 1.8z"
    />
  </svg>
));
SvgChecklist.displayName = 'Checklist';
SvgChecklist.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgChecklist;
