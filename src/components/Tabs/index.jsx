/* eslint-disable jsx-a11y/anchor-is-valid */
import _ from 'lodash';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import Tab from '../Tab';
import useArrowFocus from '../../hooks/useArrowFocus';
import { getButtonProps } from '../../utils';

const Tabs = ({ id, children, defaultActiveKey, activeKey, onSelect }) => {
  const [currentActiveKey, setCurrentActiveKey] = React.useState(defaultActiveKey);
  const tabListRef = React.useRef();

  useArrowFocus({ ref: tabListRef, selector: '[role=tab]', orientation: 'horizontal' });

  const isControlled = !_.isNil(activeKey) && _.isFunction(onSelect);
  const actualActiveKey = isControlled ? activeKey : currentActiveKey;

  const switchTab = (key) => {
    return (event) => {
      event.preventDefault();

      if (isControlled && key !== activeKey) {
        onSelect(key);
      } else if (key !== currentActiveKey) {
        setCurrentActiveKey(key);
      }
    };
  };

  const getTabKeyDown = (key, disabled) => getButtonProps(disabled ? undefined : switchTab(key)).onKeyDown;

  // aria-controls and aria-labelledby split on whitespace, so keys are encoded into the ids
  const getTabId = (key) => `${id}-tab-${encodeURIComponent(key)}`;
  const getPanelId = (key) => `${id}-panel-${encodeURIComponent(key)}`;

  const tabs = React.Children.map(children, (child) => {
    if (!child) return;
    if (child.type !== Tab) {
      console.error('<Tabs /> children must be instances of <Tab />');
      return;
    }

    // child must be a Tab instance at this point
    return React.cloneElement(child, {
      show: actualActiveKey === child.props.eventKey,
      id: getPanelId(child.props.eventKey),
      'aria-labelledby': getTabId(child.props.eventKey),
    });
  });

  const firstEnabledTab = _.find(tabs, (tab) => !tab.props.disabled);
  const fallbackFocusKey = _.some(tabs, 'props.show') ? undefined : _.get(firstEnabledTab, 'props.eventKey');

  return (
    <div data-testid="tablist-wrapper" id={id}>
      <ul role="tablist" className="nav nav-tabs" ref={tabListRef}>
        {React.Children.map(tabs, (tab) => (
          <li
            data-testid="tablist-item"
            role="presentation"
            className={classnames({ active: tab.props.show, disabled: tab.props.disabled }, tab.props.tabClassName)}
            key={tab.props.eventKey}
          >
            <a
              data-testid="tablist-a-tag"
              id={getTabId(tab.props.eventKey)}
              role="tab"
              tabIndex={tab.props.show || tab.props.eventKey === fallbackFocusKey ? 0 : -1}
              aria-selected={tab.props.show}
              aria-controls={getPanelId(tab.props.eventKey)}
              aria-disabled={tab.props.disabled || undefined}
              onClick={switchTab(tab.props.eventKey)}
              onKeyDown={getTabKeyDown(tab.props.eventKey, tab.props.disabled)}
              style={tab.props.disabled ? { pointerEvents: 'none' } : {}}
            >
              {tab.props.title}
            </a>
          </li>
        ))}
      </ul>
      <div className="tab-content">{tabs}</div>
    </div>
  );
};

Tabs.propTypes = {
  id: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  /**
   * string or number
   */
  defaultActiveKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /**
   * string or number
   */
  activeKey: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /**
   * (selectedTabKey) => {...}
   */
  onSelect: PropTypes.func,
};

export default Tabs;
