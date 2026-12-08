import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgChecklistPencilEstimate = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#a4dacd"
    viewBox="0 0 16 16"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="M2 2.7c0-.4.3-.7.7-.7H8l3 2.5v8.8c0 .4-.3.7-.7.7H2.7c-.4 0-.7-.3-.7-.7z" />
    <path
      fill="#fff"
      d="M8 2v1.8c0 .4.3.7.7.7H11zm1.3 4.1c0 .1-.1.2-.2.2H6.3c-.1 0-.2-.1-.2-.2s.1-.2.2-.2h2.8c.1 0 .2.1.2.2m-1.1 1c0 .1-.1.2-.2.2H6.3c-.1 0-.2-.1-.2-.2s.1-.2.2-.2H8c.1 0 .2.1.2.2m1.1 1.5c0 .1-.1.2-.2.2H6.3c-.1 0-.2-.1-.2-.2s.1-.2.2-.2h2.8c.1 0 .2.1.2.2m-1.1.9c0 .1-.1.2-.2.2H6.3c-.1 0-.2-.1-.2-.2s.1-.2.2-.2H8c.1 0 .2.1.2.2M9.3 11c0 .1-.1.2-.2.2H6.3c-.1 0-.2-.1-.2-.2s.1-.2.2-.2h2.8c.1 0 .2.1.2.2m-1.1.9c0 .1-.1.2-.2.2H6.3c-.1 0-.2-.1-.2-.2s.1-.2.2-.2H8c.1.1.2.1.2.2M4.3 7.4l-.7-.7q-.15-.15 0-.3t.3 0l.4.4.8-1q.15-.15.3 0t0 .3zm0 2.5-.7-.7q-.15-.15 0-.3t.3 0l.4.4.8-1q.15-.15.3 0t0 .3zm0 2.4-.7-.7q-.15-.15 0-.3t.3 0l.4.4.8-1q.15-.15.3 0t0 .3z"
    />
    <path d="M13.5 5.8c-.2 0-.5-.3-.5-.3s-.3.3-.5.3-.4-.1-.4-.3v7.6H14V5.5c-.1.1-.3.3-.5.3" />
    <path fill="#0681a1" d="M13.1 3.5V14h.4c.3 0 .6-.3.6-.6V5.5z" opacity={0.5} />
    <path fill="#0b3631" d="m13.1 3.5-.3.7c.1.1.2.2.3.2s.3-.1.3-.2z" />
  </svg>
));
SvgChecklistPencilEstimate.displayName = 'ChecklistPencilEstimate';
SvgChecklistPencilEstimate.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgChecklistPencilEstimate;
