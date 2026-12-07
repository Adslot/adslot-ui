import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgKinesso = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 22.371 22.371"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path d="m17 8.089 1.425-2.469 3.214 5.568-1.421 2.467zm-.586 12.157h-2.849l3.212-5.564h2.849zm-4.865-2.707 3.3-5.719 1.425 2.468-3.3 5.72zm-5.592 2.706-1.425-2.468h6.426l1.424 2.468zM.728 11.188 2.153 8.72l3.214 5.563-1.424 2.463zm5.228-9.055h2.849L5.593 7.696H2.746zm3.44.238 1.425 2.468-3.3 5.72L6.096 8.09zm8.529 2.86L16.5 7.698H9.9l1.424-2.468zm-4.361 3.1h2.849l3.258 5.643.046.078h-2.848l-.046-.078zm-4.029 5.716-1.651-2.86 1.651-2.86h3.3l1.651 2.86-1.65 2.86zm-3.578 0-3.3-5.722H5.5l3.3 5.722zm-.091.633h6.606l-1.424 2.466-6.6-.008zM16.414 2.13l1.425 2.47h-6.427L9.987 2.131zm.364-.63H5.593L0 11.186l5.592 9.685h11.186l5.593-9.687z" />
  </svg>
));
SvgKinesso.displayName = 'Kinesso';
SvgKinesso.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgKinesso;
