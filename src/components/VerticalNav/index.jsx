import _ from 'lodash';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import './styles.css';

const MenuItem = ({ children }) => children;

class VerticalNav extends React.Component {
  constructor(props) {
    super(props);
    this.menuList = this.renderMenu(props);
    this.contentList = this.renderContent(props);
  }

  shouldComponentUpdate(nextProps) {
    this.menuList = this.renderMenu(nextProps);

    // only render collapse/expand
    if (nextProps.isCollapsed !== this.props.isCollapsed) {
      return true;
    }

    this.contentList = this.renderContent(nextProps);
    return true;
  }

  getItems = (children) => _.filter(React.Children.toArray(children), React.isValidElement);

  getActiveTabIndex = (items) => {
    const activeIndex = _.findIndex(items, 'props.isActive');
    return activeIndex === -1 ? 0 : activeIndex;
  };

  renderContent = ({ children }) => {
    const items = this.getItems(children);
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
    const items = this.getItems(children);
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
          aria-label="render-menu"
          data-testid="vertical-nav-menu-item"
          key={child.key}
          className={classNames}
          onClick={child.props.onClick}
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
          {this.menuList}
        </div>
        <div className="aui--vertical-navigation-component__content">{this.contentList}</div>
      </div>
    );
  }
}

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
