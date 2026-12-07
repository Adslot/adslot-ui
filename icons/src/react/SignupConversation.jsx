import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
const SvgSignupConversation = React.forwardRef(({ className, size = 16, ...props }, ref) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    ref={ref}
    className={classnames('svg-icon', className)}
    width={size}
    height={size}
    {...props}
  >
    <path
      fill="#546a79"
      d="M30 67.5c0 2.8 2.2 5 5 5h30l15 15v-15h5c2.8 0 5-2.2 5-5v-40c0-2.8-2.2-5-5-5H35c-2.8 0-5 2.2-5 5z"
    />
    <path
      fill="#f0f1f1"
      d="M70 57.5c0 2.8-2.2 5-5 5H35l-15 15v-15h-5c-2.8 0-5-2.2-5-5v-40c0-2.8 2.2-5 5-5h50c2.8 0 5 2.2 5 5z"
    />
    <path fill="#fff" d="M69.2 14.7c-.9-1.4-2.4-2.2-4.2-2.2H15c-2.8 0-5 2.2-5 5v40c0 2.8 2.2 5 5 5h5v1.4z" />
    <circle cx={25} cy={37.5} r={5} fill="#546a79" />
    <circle cx={40} cy={37.5} r={5} fill="#546a79" />
    <circle cx={55} cy={37.5} r={5} fill="#546a79" />
  </svg>
));
SvgSignupConversation.displayName = 'SignupConversation';
SvgSignupConversation.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};
export default SvgSignupConversation;
