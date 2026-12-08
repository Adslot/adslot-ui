import React from 'react';
import PropTypes from 'prop-types';
import { expandDts } from '../../utils';
import './styles.css';

const Grid = React.forwardRef(({ children, dts, tabIndex }, ref) => (
  <div ref={ref} data-testid="grid-wrapper" className="grid-component" tabIndex={tabIndex} {...expandDts(dts)}>
    {children}
  </div>
));

Grid.propTypes = {
  /**
   * the children to be rendered
   */
  children: PropTypes.node,
  /**
   * data-test-selector of the grid
   */
  dts: PropTypes.string,
  /**
   * tabIndex of the grid; -1 lets it take focus programmatically without becoming a tab stop
   */
  tabIndex: PropTypes.number,
};

export default Grid;
