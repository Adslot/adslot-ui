import classnames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';

const Tab = ({ children, id, show, 'aria-labelledby': ariaLabelledBy }) => (
  <div
    data-testid="tab-wrapper"
    id={id}
    role="tabpanel"
    aria-labelledby={ariaLabelledBy}
    aria-hidden={!show}
    className={classnames(['tab-pane', 'fade', { active: show, in: show }])}
  >
    {children}
  </div>
);

Tab.propTypes = {
  children: PropTypes.node.isRequired,
  /**
   * string or number
   */
  eventKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  id: PropTypes.string,
  'aria-labelledby': PropTypes.string,
  title: PropTypes.node.isRequired,
  tabClassName: PropTypes.string,
  disabled: PropTypes.bool,
  show: PropTypes.bool,
};

export default Tab;
