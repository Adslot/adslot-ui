import PropTypes from 'prop-types';
import React from 'react';
import GridCell from '../../../Grid/Cell';
import Spinner from '../../../Spinner';

const TreePickerNodeExpander = ({ disabled = false, isLoading = false, onClick }) => {
  const props = {
    dts: 'expander',
    'aria-label': 'Expand',
    onClick: isLoading || disabled ? null : onClick,
  };

  return (
    <GridCell {...props}>
      {isLoading ? <Spinner size="small" /> : <div className="treepickernode-component-expander" />}
    </GridCell>
  );
};

TreePickerNodeExpander.propTypes = {
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
};

export default TreePickerNodeExpander;
