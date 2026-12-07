import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgAditionIcon16Px = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 15.99 14.81"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g data-name="Layer 2">
      <g data-name="Layer 1">
        <path fill="silver" d="M9.32 2.25 6.25.5.11 4.13l6.11 3.48 3.19-1.67-3-1.98z" />
        <path fill="#898989" d="m12.42 11.39-6.18 3.42-.02-7.2 3.19-1.67v3.69l3.01-1.87zm-3.1-9.14.09 3.69-3-1.98z" />
        <path fill="silver" d="M12.42 7.76 9.41 9.63V5.94z" />
        <path fill="#b3b3b3" d="m0 11.39 6.24 3.42-.02-7.2L.11 4.13z" />
        <path fill="silver" d="M9.89 1.85c.07 0 3-1.85 3-1.85l3.08 1.76-3 2Z" />
        <path fill="#b3b3b3" d="m9.95 5.52-.06-3.67 3.05 1.88.06 3.59z" />
        <path fill="#898989" d="M15.99 5.38 13 7.32l-.06-3.59 2.99-1.97z" />
      </g>
    </g>
  </svg>
));
SvgAditionIcon16Px.displayName = 'AditionIcon16Px';
SvgAditionIcon16Px.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgAditionIcon16Px;
