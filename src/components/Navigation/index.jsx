import _ from 'lodash';
import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { expandDts, getButtonProps } from '../../utils';
import getValidChildren from '../../getValidChildren';
import './styles.css';

const Nav = ({ stacked = false, className, onSelect, activeKey, barPosition = 'bottom', children, dts }) => {
  const navItems = _.map(getValidChildren(children), (child) => React.cloneElement(child, { onSelect, activeKey }));

  return (
    <nav data-testid="nav-component-wrapper" {...expandDts(dts)}>
      <ul
        data-testid="nav-component"
        className={classnames('aui--nav', 'nav-borderless', `${barPosition}-bar`, { stacked: stacked }, className)}
      >
        {navItems}
      </ul>
    </nav>
  );
};

export const NavItem = ({ className, disabled, activeKey, eventKey, href, onSelect, children }) => {
  const isActive = !_.isNil(eventKey) && activeKey === eventKey;

  const onItemClick = () => {
    onSelect?.(eventKey);
  };

  const onDisabledLinkClick = (event) => {
    event.preventDefault();
  };

  const itemButtonProps = getButtonProps(
    !href && _.isFunction(onSelect) ? onItemClick : undefined,
    undefined,
    disabled
  );

  return (
    <li
      data-testid="nav-item-component"
      role="presentation"
      className={classnames('aui--nav-item', { active: isActive, disabled }, className)}
      onClick={disabled ? _.noop : onItemClick}
      aria-current={isActive && !href ? 'true' : undefined}
      {...itemButtonProps}
    >
      {href ? (
        <a
          data-testid="nav-item-anchor"
          href={href}
          aria-current={isActive ? 'page' : undefined}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : undefined}
          onClick={disabled ? onDisabledLinkClick : undefined}
          onAuxClick={disabled ? onDisabledLinkClick : undefined}
        >
          {children}
        </a>
      ) : (
        children
      )}
    </li>
  );
};

Nav.propTypes = {
  /**
   * NavItems are be positioned horizontally or vertically.
   */
  stacked: PropTypes.bool,
  className: PropTypes.string,
  /**
   * A callback fired when any children is selected.
   * e.g. onSelect = {(eventKey) => console.log(eventKey)}
   * where the eventKey is the unique key of each child.
   */
  onSelect: PropTypes.func,
  /**
   * A key for the current active item
   */
  activeKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  children: PropTypes.node,
  /**
   * define the position (styling) of the active item bar
   */
  barPosition: PropTypes.oneOf(['top', 'bottom', 'none']),
  /**
   * render `data-test-selector` onto the component. It can be useful for testing.
   */
  dts: PropTypes.string,
};

NavItem.propTypes = {
  /**
   * Disable one menu item.
   */
  disabled: PropTypes.bool,
  className: PropTypes.string,
  onSelect: PropTypes.func,
  activeKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  children: PropTypes.node,
  /**
   * A key for each item, and can be used in onSelect
   */
  eventKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /**
   * Define the href of the <a />
   */
  href: PropTypes.string,
};

Nav.displayName = 'Navigation';

export default Nav;
