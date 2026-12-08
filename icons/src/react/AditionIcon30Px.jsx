import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAditionIcon30Px = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 29.91 27.71"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g data-name="Layer 2">
      <g data-name="Layer 1">
        <path fill="silver" d="M17.43 4.21 11.7.94.21 7.73l11.42 6.5 5.98-3.11L12 7.4z" />
        <path
          fill="#898989"
          d="m23.23 21.32-11.56 6.39-.04-13.48 5.98-3.11v6.89l5.62-3.48zm-5.8-17.11.18 6.91L12 7.4z"
        />
        <path fill="silver" d="m23.23 14.53-5.62 3.48v-6.89z" />
        <path fill="#b3b3b3" d="m0 21.32 11.67 6.39-.04-13.48L.21 7.73z" />
        <path fill="silver" d="M18.5 3.47C18.63 3.43 24 0 24 0l5.8 3.29L24.21 7Z" />
        <path fill="#b3b3b3" d="m18.61 10.33-.11-6.86 5.71 3.5.11 6.72z" />
        <path fill="#898989" d="m29.91 10.06-5.59 3.63-.11-6.72 5.59-3.68z" />
      </g>
    </g>
  </svg>
));
SvgAditionIcon30Px.displayName = 'AditionIcon30Px';
SvgAditionIcon30Px.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAditionIcon30Px;
