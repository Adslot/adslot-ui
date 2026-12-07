import classnames from 'classnames';
import _ from 'lodash';
import PropTypes from 'prop-types';
import React from 'react';
import { useCollapse } from '../../hooks/useCollapse';
import { getButtonProps } from '../../utils';
import './styles.css';

const Panel = ({ onClick, className, children, dts, icon, id, isCollapsed, title, animate = true }) => {
  const onHeaderClick = () => {
    onClick?.(id);
  };

  const isClickable = _.isFunction(onClick);
  const headerButtonProps = getButtonProps(isClickable ? onHeaderClick : undefined);

  const { height, containerRef, transitionState } = useCollapse({
    collapsed: isCollapsed,
    transitionMs: animate ? 250 : null,
  });

  const classesCombined = classnames([
    'panel-component',
    { collapsed: isCollapsed, [transitionState]: transitionState },
    className,
  ]);

  return (
    <div data-testid="panel-wrapper" className={classesCombined} data-test-selector={dts}>
      <div
        data-testid="panel-header"
        className="panel-component-header clearfix"
        onClick={onHeaderClick}
        aria-expanded={isClickable ? !isCollapsed : undefined}
        {...headerButtonProps}
      >
        {icon}
        {title}
      </div>
      <div
        style={{ height }}
        className={classnames('panel-component-content-wrapper', {
          animate,
        })}
      >
        <div ref={containerRef} data-testid="panel-content" className="panel-component-content">
          {children}
        </div>
      </div>
    </div>
  );
};

Panel.propTypes = {
  /**
   * Identifies the panel. It is passed to `onClick`.
   */
  id: PropTypes.string.isRequired,
  /**
   * Adds additional class names to the panel.
   */
  className: PropTypes.string,
  /**
   * Adds `data-test-selector` to the panel.
   */
  dts: PropTypes.string,
  /**
   * An icon shown in the header, before the title.
   */
  icon: PropTypes.node,
  /**
   * The content of the panel header.
   */
  title: PropTypes.node.isRequired,
  /**
   * Hides the panel content, leaving only the header.
   */
  isCollapsed: PropTypes.bool,
  /**
   * Called when the header is clicked.
   * The panel does not collapse by itself: update `isCollapsed` here.
   * @param {string} id - the panel id
   */
  onClick: PropTypes.func,
  /**
   * The content of the panel, hidden when collapsed.
   */
  children: PropTypes.node,
  /**
   * Animates the content height when the panel collapses or expands.
   */
  animate: PropTypes.bool,
};

export default Panel;
