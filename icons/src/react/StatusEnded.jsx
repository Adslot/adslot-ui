import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgStatusEnded = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#ababab"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <circle cx={8} cy={8} r={7} />
    <path fill="none" stroke="#fff" strokeLinecap="round" strokeMiterlimit={10} strokeWidth={1.5} d="M4.5 8h7" />
  </svg>
));
SvgStatusEnded.displayName = 'StatusEnded';
SvgStatusEnded.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgStatusEnded;
