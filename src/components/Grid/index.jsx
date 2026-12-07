import React from 'react';
import PropTypes from 'prop-types';
import { expandDts } from '../../utils';
import './styles.css';

const Grid = React.forwardRef(({ children, dts }, ref) => (
  <div ref={ref} data-testid="grid-wrapper" className="grid-component" {...expandDts(dts)}>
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
};

export default Grid;
