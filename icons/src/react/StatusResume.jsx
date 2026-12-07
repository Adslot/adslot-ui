import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgStatusResume = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <circle cx={8} cy={8} r={7} />
    <path fill="#fff" d="M10.5 7.8 6.6 5.5c-.1-.1-.3 0-.3.1v4.6c0 .1.1.2.3.2h.1l3.9-2.3s0-.1-.1-.3c.1 0 0 0 0 0" />
  </svg>
));
SvgStatusResume.displayName = 'StatusResume';
SvgStatusResume.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgStatusResume;
