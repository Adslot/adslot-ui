import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgNotification = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 12 12"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g fill="currentColor" stroke="#707070" strokeWidth={0.35}>
      <path d="M10.759 8.168a.2.2 0 0 0 .01-.041.2.2 0 0 0 0-.043.2.2 0 0 0-.007-.043.2.2 0 0 0-.021-.04l-.017-.032h-.006v-.007a5.8 5.8 0 0 1-1.5-4.213A2.74 2.74 0 0 0 7.64 1.038a3.63 3.63 0 0 0-3.279 0 2.74 2.74 0 0 0-1.579 2.71 5.8 5.8 0 0 1-1.5 4.214v.007h-.006L1.259 8a.2.2 0 0 0-.021.04.2.2 0 0 0-.007.043.2.2 0 0 0 0 .043.2.2 0 0 0 .009.04.2.2 0 0 0 .013.043l.024.035.023.032h.007v.006a7.87 7.87 0 0 0 9.4 0v-.006h.007l.023-.032a.2.2 0 0 0 .025-.035zm-8.991-.092a6.3 6.3 0 0 0 1.455-4.35 2.285 2.285 0 0 1 1.331-2.29 3.18 3.18 0 0 1 2.868 0 2.285 2.285 0 0 1 1.33 2.29 6.3 6.3 0 0 0 1.456 4.35 7.43 7.43 0 0 1-8.44.002z" />
      <path d="M7.014 10.103a.227.227 0 0 0-.227.227c0 .316-.366.583-.8.583s-.8-.267-.8-.583a.227.227 0 1 0-.453 0 1.275 1.275 0 0 0 2.5 0 .227.227 0 0 0-.22-.227z" />
    </g>
  </svg>
));
SvgNotification.displayName = 'Notification';
SvgNotification.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgNotification;
