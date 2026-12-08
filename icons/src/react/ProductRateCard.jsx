import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgProductRateCard = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <g fill="currentColor">
      <path d="M6.484 10.755V8.618a1.35 1.35 0 0 1 .84.517.354.354 0 1 0 .58-.407 2.1 2.1 0 0 0-1.42-.815v-.448a.354.354 0 0 0-.708 0v.438a1.86 1.86 0 0 0-1.708 1.72c0 1.02 1.023 1.444 1.708 1.659v2.13a3.3 3.3 0 0 1-1.36-.632.354.354 0 0 0-.447.55 3.95 3.95 0 0 0 1.806.794v.448a.354.354 0 0 0 .707 0v-.438a1.86 1.86 0 0 0 1.708-1.72c.002-.967-.91-1.414-1.706-1.66M4.776 9.623a1.13 1.13 0 0 1 1-1v1.908c-.7-.26-1-.535-1-.909zm1.708 3.793V11.5c.885.32 1 .667 1 .914a1.13 1.13 0 0 1-1 1.001" />
      <path d="M16.469 1.499H5.651a2.03 2.03 0 0 0-2.03 2.028.4.4 0 0 0 .02.1h-.115a2.03 2.03 0 0 0-2.03 2.03v10.816a2.03 2.03 0 0 0 2.03 2.029h10.816a2.03 2.03 0 0 0 2.03-2.03v-.115a.3.3 0 0 0 .1.02 2.03 2.03 0 0 0 2.03-2.028V3.528a2.03 2.03 0 0 0-2.034-2.03m-.8 14.97a1.32 1.32 0 0 1-1.322 1.321H3.53a1.323 1.323 0 0 1-1.322-1.32V5.658a1.32 1.32 0 0 1 1.321-1.32h10.817a1.32 1.32 0 0 1 1.32 1.32zm2.125-2.125a1.323 1.323 0 0 1-1.32 1.322.3.3 0 0 0-.1.018V5.659a2.03 2.03 0 0 0-2.03-2.03H4.312a.4.4 0 0 0 .019-.1 1.323 1.323 0 0 1 1.32-1.32H16.47a1.323 1.323 0 0 1 1.32 1.32z" />
      <path d="M13.176 7.875h-2.813a.354.354 0 0 0 0 .708h2.813a.354.354 0 0 0 0-.709m0 2.124h-2.813a.354.354 0 0 0 0 .707h2.813a.354.354 0 0 0 0-.707m0 2.124h-2.813a.354.354 0 0 0 0 .709h2.813a.354.354 0 0 0 0-.709m0 2.126h-2.813a.354.354 0 0 0 0 .707h2.813a.354.354 0 0 0 0-.707" />
    </g>
  </svg>
));
SvgProductRateCard.displayName = 'ProductRateCard';
SvgProductRateCard.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgProductRateCard;
