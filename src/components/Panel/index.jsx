import classnames from 'classnames';
import _ from 'lodash';
import PropTypes from 'prop-types';
import React from 'react';
import { useCollapse } from '../../hooks/useCollapse';
import './styles.css';

const Panel = (props) => {
  const {
    onClick,
    className,
    children,
    dts,
    icon,
    id,
    isCollapsed,
    title,
    animate = true,
    headerActions,
    toggleOn = 'header',
    toggleLabel,
  } = props;
  const titleId = React.useId();
  const isClickable = _.isFunction(onClick);
  const isChevronToggle = toggleOn === 'chevron';
  // presence, not value: actions that come and go must not replace the focused toggle button
  const hasHeaderRow = isChevronToggle || _.has(props, 'headerActions');

  const onHeaderClick = () => {
    onClick?.(id);
  };

  const { height, containerRef, transitionState } = useCollapse({
    collapsed: isCollapsed,
    transitionMs: animate ? 250 : null,
  });

  const classesCombined = classnames([
    'panel-component',
    { collapsed: isCollapsed, [transitionState]: transitionState },
    className,
  ]);

  const toggleProps = {
    type: 'button',
    'data-testid': 'panel-header',
    'aria-expanded': isClickable ? !isCollapsed : undefined,
    onClick: onHeaderClick,
  };

  const header = hasHeaderRow ? (
    <div
      className={classnames('panel-component-header', 'panel-component-header-row', {
        'toggle-on-chevron': isChevronToggle,
      })}
    >
      {isChevronToggle ? (
        <>
          {icon}
          <div id={titleId} className="panel-component-title">
            {title}
          </div>
        </>
      ) : (
        <button {...toggleProps} className="panel-component-title-toggle">
          {icon}
          {title}
        </button>
      )}
      <div className="panel-component-header-actions">{headerActions}</div>
      {isChevronToggle ? (
        <button
          {...toggleProps}
          className="panel-component-chevron-toggle"
          aria-label={toggleLabel}
          aria-labelledby={toggleLabel ? undefined : titleId}
        />
      ) : null}
    </div>
  ) : (
    <button {...toggleProps} className="panel-component-header clearfix">
      {icon}
      {title}
    </button>
  );

  return (
    <div data-testid="panel-wrapper" className={classesCombined} data-test-selector={dts}>
      {header}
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
   * Called when the header is clicked, or only the chevron when `toggleOn` is `chevron`.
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
  /**
   * Controls shown at the end of the header, outside the button that toggles the panel, such as a "Clear" link.
   * Once passed, even as `null` or `undefined`, the header keeps the same markup while actions come and go.
   */
  headerActions: PropTypes.node,
  /**
   * What toggles the panel: the whole `header`, or only a `chevron` button at the end of it.
   * Use `chevron` when the title holds a control, such as a radio button or an editable name.
   */
  toggleOn: PropTypes.oneOf(['header', 'chevron']),
  /**
   * The accessible name of the chevron button when `toggleOn` is `chevron`. Defaults to the title's text.
   * Set it when the title holds a control: an empty editable name leaves the chevron unnamed, and a radio's label names
   * both the radio and the chevron.
   */
  toggleLabel: PropTypes.string,
};

export default Panel;
