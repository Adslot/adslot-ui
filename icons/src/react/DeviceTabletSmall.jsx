import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgDeviceTabletSmall = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="none" d="M0 0h16v16H0z" />
    <path fill="none" d="M1 1h14v14H1z" />
    <g fill="currentColor">
      <path d="M12.9 1H3.1c-.5 0-1 .4-1 .8v12.3c0 .5.4.8.9.8h9.8c.5 0 .9-.4.9-.8V1.8c.1-.4-.3-.8-.8-.8m.3 13.2c0 .1-.1.3-.3.3H3.1q-.3 0-.3-.3V1.8c0-.1.1-.3.3-.3h9.8q.3 0 .3.3z" />
      <path d="M12.4 2.2H3.6q-.3 0-.3.3V13q0 .3.3.3h8.7q.3 0 .3-.3V2.5c0-.2-.1-.3-.2-.3m-.3 10.5H3.9V2.8h8.2zm-4.3.9c-.1.1-.1.1-.1.2s0 .2.1.2c.1.1.1.1.2.1s.2 0 .2-.1c.1-.1.1-.1.1-.2s0-.2-.1-.2c-.1-.1-.3-.1-.4 0" />
    </g>
  </svg>
));
SvgDeviceTabletSmall.displayName = 'DeviceTabletSmall';
SvgDeviceTabletSmall.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgDeviceTabletSmall;
