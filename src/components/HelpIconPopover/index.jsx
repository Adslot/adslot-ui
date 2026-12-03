import PropTypes from 'prop-types';
import React from 'react';
import { expandDts } from '../../utils';
import Popover from '../Popover';
import './styles.css';

const HelpIconPopover = ({ children, id, placement = 'right' }) => {
  const tooltipId = React.useId();

  return (
    <div {...expandDts(id)} data-testid="help-icon-popover-wrapper" className="help-icon-popover-component">
      <Popover
        triggers={['hover', 'focus']}
        placement={placement}
        popoverContent={
          <div id={tooltipId} role="tooltip">
            {children}
          </div>
        }
      >
        <div
          data-testid="help-icon-popover-trigger"
          className="help-icon-popover-component-trigger"
          role="button"
          tabIndex={0}
          aria-label="Help"
          aria-describedby={tooltipId}
        />
      </Popover>
    </div>
  );
};

HelpIconPopover.propTypes = {
  children: PropTypes.node.isRequired,
  id: PropTypes.string.isRequired,
  placement: PropTypes.oneOf(['top', 'right', 'bottom', 'left']),
};

export default HelpIconPopover;
