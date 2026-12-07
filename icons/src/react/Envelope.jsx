import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgEnvelope = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M2 3.5h12v9H2z" opacity={0.3} />
    <path d="M9.1 7c-.2-.2-.7-.5-1.1-.5s-.9.3-1.1.5L2 12.5h12z" opacity={0.5} />
    <path fill="#fff" d="M6.9 9c.2.2.7.4 1.1.4s.9-.2 1.1-.5L14 3.5H2z" />
  </svg>
));
SvgEnvelope.displayName = 'Envelope';
SvgEnvelope.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgEnvelope;
