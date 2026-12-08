import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgMarketplaceWindowQuery = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path fill="#edf0f1" d="M10 10h80v80H10z" />
    <path fill="#546a79" d="M10 10h80v16.6H10z" />
    <path fill="#fff" d="M22.4 37.6H79V79H22.4z" />
    <path
      fill="#546a79"
      d="M50 68.5c0 .5-.2 1-.7 1.4-.4.4-1.1.6-1.8.6-.8 0-1.4-.2-1.9-.6s-.7-.9-.7-1.4v-.9c0-.5.2-1 .7-1.4s1.1-.6 1.9-.6q1.05 0 1.8.6c.5.4.7.9.7 1.4zm5.1-13.8c-.3.6-.7 1.1-1.1 1.5s-.9.8-1.4 1.1-1 .7-1.4 1-.8.7-1 1.2c-.3.4-.4.9-.4 1.5v.6q0 .6-.6 1.2c-.4.4-.9.6-1.5.7h-.1c-.6 0-1.1-.2-1.5-.5-.4-.4-.6-.8-.6-1.3 0-1.1.2-2 .4-2.7.3-.7.7-1.4 1.1-1.9s.9-1 1.4-1.3c.5-.4 1-.7 1.4-1s.7-.7 1-1 .4-.7.4-1.2c0-.8-.2-1.4-.7-1.8s-1.1-.6-1.9-.6c-.5 0-1 0-1.4.1s-.7.2-1 .3-.6.3-.8.6c-.3.3-.5.6-.8 1s-.6.6-1.1.8-1.1.1-1.7-.1c-.5-.3-.8-.6-1-1q-.15-.6 0-1.2c.1-.3.3-.8.6-1.3s.8-1 1.5-1.5c.6-.5 1.4-.9 2.3-1.2s2.1-.5 3.3-.5c1.3 0 2.4.2 3.2.6.9.4 1.6.9 2.2 1.5.5.6 1 1.3 1.2 2.1s.4 1.6.4 2.4c0 .6-.1 1.3-.4 1.9"
    />
    <circle cx={18.3} cy={18.3} r={4.1} fill="#ed7061" />
    <circle cx={30.7} cy={18.3} r={4.1} fill="#efc41b" />
    <circle cx={43.1} cy={18.3} r={4.1} fill="#4fba6e" />
  </svg>
));
SvgMarketplaceWindowQuery.displayName = 'MarketplaceWindowQuery';
SvgMarketplaceWindowQuery.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgMarketplaceWindowQuery;
