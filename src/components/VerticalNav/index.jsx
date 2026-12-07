import _ from 'lodash';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import { getButtonProps } from '../../utils';
import getValidChildren from '../../getValidChildren';
import './styles.css';

const MenuItem = ({ children }) => children;

class VerticalNav extends React.Component {
  getActiveTabIndex = (items) => {
    const activeIndex = _.findIndex(items, 'props.isActive');
    return activeIndex === -1 ? 0 : activeIndex;
  };

  renderContent = ({ children }) => {
    const items = getValidChildren(children);
    const activeTabIndex = this.getActiveTabIndex(items);
    const contentList = _.map(items, (child, index) => {
      if (!child.props.content) {
        console.warn('Navigation does not render MenuItem that have no content prop.');
        return null;
      }

      const contentClassnames = classnames([
        'aui--vertical-navigation-component__content-item',
        { 'aui--vertical-navigation-component__content-item-is-active': index === activeTabIndex },
      ]);

      return (
        <div
          key={child.key}
          aria-label="render-content"
          className={contentClassnames}
          data-test-selector={child.props.dts}
        >
          {child}
        </div>
      );
    });

    return _.compact(contentList);
  };

  renderMenu = ({ children, isCollapsed }) => {
    const menuList = [];
    const items = getValidChildren(children);
    const activeTabIndex = this.getActiveTabIndex(items);

    _.forEach(items, (child, index) => {
      if (!child.props.content) {
        console.warn('Navigation does not render MenuItem that have no content prop.');
        return;
      }

      const classNames = classnames([
        'aui--vertical-navigation-component__menu-item',
        { 'aui--vertical-navigation-component__menu-item-is-active': index === activeTabIndex },
      ]);
      menuList.push(
        <div
          data-testid="vertical-nav-menu-item"
          key={child.key}
          className={classNames}
          onClick={child.props.onClick}
          aria-current={index === activeTabIndex ? 'true' : undefined}
          {...getButtonProps(child.props.onClick, child.props['aria-label'])}
        >
          {child.props.content({ isCollapsed })}
        </div>
      );
    });

    return menuList;
  };

  render() {
    const { className, dts, collapsable, isCollapsed } = this.props;
    const componentClasses = classnames('aui--vertical-navigation-component', className);
    const menuList = this.renderMenu(this.props);
    const contentList = this.renderContent(this.props);

    const menuClasses = classnames([
      'aui--vertical-navigation-component__menu',
      'aui--vertical-navigation-component__menu-is-animated',
      {
        'aui--vertical-navigation-component__menu-is-collapsed': isCollapsed,
      },
    ]);

    return (
      <div data-testid="vertical-nav-wrapper" className={componentClasses} data-test-selector={dts}>
        <div data-testid="vertical-nav-menu" className={menuClasses}>
          {collapsable ? (
            <div
              data-testid="vertical-nav-menu-item"
              className="aui--vertical-navigation-component__menu-item"
              onClick={this.props.onClick}
              aria-expanded={_.isFunction(this.props.onClick) ? !isCollapsed : undefined}
              {...getButtonProps(this.props.onClick, 'Toggle menu')}
            >
              <div
                data-testid="vertical-nav-menu-item-collapse"
                className="aui--vertical-navigation-component__menu-item-collapse"
              >
                <div
                  data-testid="vertical-nav-menu-item-collapse-icon"
                  className="aui--vertical-navigation-component__menu-item-collapse-icon"
                />
              </div>
            </div>
          ) : null}
          {menuList}
        </div>
        <div className="aui--vertical-navigation-component__content">{contentList}</div>
      </div>
    );
  }
}

MenuItem.propTypes = {
  /**
   * render function for the menu entry, called with `{ isCollapsed }`
   */
  content: PropTypes.func.isRequired,
  /**
   * accessible name of the menu entry when it is clickable, e.g. when `content` renders only an icon while collapsed
   */
  'aria-label': PropTypes.string,
  /**
   * event handler for clicking on the menu entry
   */
  onClick: PropTypes.func,
  /**
   * mark this item as the active one; the first item is active when none is
   */
  isActive: PropTypes.bool,
  /**
   * render `data-test-selector` onto the item's content panel. It can be useful for testing.
   */
  dts: PropTypes.string,
  /**
   * the panel content shown when this item is active
   */
  children: PropTypes.node,
};

VerticalNav.MenuItem = MenuItem;

VerticalNav.propTypes = {
  /**
   * 	control whether the MenuItem can be folded into a collapse icon (hamburger)
   */
  collapsable: PropTypes.bool,
  isCollapsed: PropTypes.bool,
  /**
   * event handler for clicking on the collapse/expand button
   * </br>
   * const onClick = () => ...
   */
  onClick: PropTypes.func,
  /**
   * 	render `data-test-selector` onto the component. It can be useful for testing.
   */
  dts: PropTypes.string,
  className: PropTypes.string,
};

VerticalNav.defaultProps = {
  collapsable: true,
  isCollapsed: false,
};

export default VerticalNav;
