import _ from 'lodash';
import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import useArrowFocus from '../../hooks/useArrowFocus';
import useCallbackRef from '../../hooks/useCallbackRef';
import Popover from '../Popover';
import { popoverPlacements } from '../Popover/constants';
import Panel from '../Panel';
import Button from '../Button';
import Checkbox from '../Checkbox';
import Radio from '../Radio';
import RadioGroup, { RadioGroupProvider } from '../RadioGroup';
import CheckboxGroup from '../CheckboxGroup';
import { useCheckboxGroup } from '../CheckboxGroup/CheckboxGroupContext';
import { expandDts } from '../../utils';
import invariant from '../../invariant';
import { getFocusableNodes } from '../../focus';
import { elementPropType } from '../../prop-types/elementPropType';
import './styles.css';

const ITEM_SELECTOR = '.aui--dropdown-item, .aui--dropdown-group > .panel-component-header';

const forbiddenChildTypes = [Checkbox, CheckboxGroup, Radio, RadioGroup];

const forbiddenChildrenInvariant = (children) =>
  invariant(
    !_.some(React.Children.toArray(children), (child) => _.includes(forbiddenChildTypes, child.type)),
    'DropdownMenu: all Radio and Checkbox components should come from DropdownMenu, e.g <DropdownMenu.CheckboxGroup />'
  );

const chevronIcon = (
  <svg className="aui--dropdown-chevron" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">
    <path
      fill="currentColor"
      d="M5 7.4a.73.73 0 0 1-.52-.22L1.16 3.86a.73.73 0 0 1 0-1 .72.72 0 0 1 1 0L5 5.62l2.8-2.8a.74.74 0 1 1 1 1L5.52 7.18A.74.74 0 0 1 5 7.4z"
    />
  </svg>
);

const DropdownMenuContext = React.createContext({});

/**
 * @typedef {object} DropdownMenuContextValue
 * @property {boolean} open open state
 * @property {function} closeMenu closes this menu and focuses its trigger
 * @property {function} closeRootMenu closes the outermost menu and focuses its trigger
 * @property {function} onOpenChange called with `(isOpen, event)`: calls `onOpen` or `onClose` and sets the open state
 * @property {object} triggerRef
 * @property {object} contentRef
 * @property {boolean} closeOnItemClick
 * @property {string} triggerId
 * @property {string} contentId
 * @property {boolean} isSubMenu
 * @returns {DropdownMenuContextValue}
 **/
const useDropdownMenu = () => React.useContext(DropdownMenuContext);

const useCloseOnSelect = () => {
  const { closeRootMenu, closeOnItemClick, pressedKeyRef } = useDropdownMenu();

  return () => {
    if (closeOnItemClick && pressedKeyRef.current !== ' ') closeRootMenu();
  };
};

const DropdownMenu = ({
  onOpen,
  onClose,
  closeOnItemClick,
  triggerRef: triggerRefProp,
  submenu = false,
  triggerId,
  contentId,
  defaultOpen = false,
  children,
}) => {
  const id = React.useId();
  const ownTriggerRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const pressedKeyRef = React.useRef(null);
  const triggerRef = triggerRefProp ?? ownTriggerRef;
  const onOpenRef = useCallbackRef(onOpen);
  const onCloseRef = useCallbackRef(onClose);
  const parent = useDropdownMenu();
  const isSubMenu = submenu && !_.isEmpty(parent);

  const [open, setOpen] = React.useState(defaultOpen);

  React.useEffect(() => {
    setOpen(defaultOpen);
  }, [defaultOpen]);

  const onOpenChange = React.useCallback(
    (isOpen, event) => {
      (isOpen ? onOpenRef : onCloseRef).current?.(event);
      setOpen(isOpen);
    },
    [onOpenRef, onCloseRef]
  );

  const closeMenu = React.useCallback(
    (event) => {
      onOpenChange(false, event);
      triggerRef.current?.focus();
    },
    [onOpenChange, triggerRef]
  );

  const value = React.useMemo(
    () => ({
      open,
      triggerRef,
      contentRef,
      pressedKeyRef,
      onOpenChange,
      closeMenu,
      closeRootMenu: parent.closeRootMenu ?? closeMenu,
      closeOnItemClick: closeOnItemClick ?? parent.closeOnItemClick ?? true,
      isSubMenu,
      triggerId: triggerId ?? `${id}trigger`,
      contentId: contentId ?? `${id}content`,
      menus: _.concat(parent.menus ?? [], { triggerRef, contentRef, onOpenChange }),
    }),
    [
      open,
      triggerRef,
      onOpenChange,
      closeMenu,
      parent.closeRootMenu,
      parent.closeOnItemClick,
      parent.menus,
      closeOnItemClick,
      isSubMenu,
      triggerId,
      contentId,
      id,
    ]
  );

  return (
    <DropdownMenuContext.Provider value={value}>
      {_.isFunction(children) ? children(value) : children}
    </DropdownMenuContext.Provider>
  );
};

const DropdownMenuTrigger = ({ className, children, icon = chevronIcon, onKeyDown, ...rest }) => {
  const { triggerRef, triggerId, contentId, isSubMenu, open, onOpenChange } = useDropdownMenu();

  return (
    <Button
      iconPosition="right"
      {...rest}
      {...(isSubMenu ? { variant: 'borderless', fullWidth: true, role: 'menuitem' } : {})}
      ref={triggerRef}
      id={triggerId}
      icon={icon}
      aria-haspopup="menu"
      aria-expanded={open ? true : undefined}
      aria-controls={open ? contentId : undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (isSubMenu && event.key === 'ArrowRight' && !event.defaultPrevented) {
          event.preventDefault();
          onOpenChange(true, event);
        }
      }}
      className={classNames('aui--dropdown-trigger', { active: open, 'aui--dropdown-item': isSubMenu }, className)}
    >
      {children}
    </Button>
  );
};

const DropdownMenuList = ({ children, dts, className }) => {
  const { contentRef, pressedKeyRef, isSubMenu, closeMenu, triggerId, contentId } = useDropdownMenu();

  useArrowFocus({ ref: contentRef, selector: ITEM_SELECTOR });

  const onKeyDown = (event) => {
    pressedKeyRef.current = null;
    if (event.defaultPrevented || !contentRef.current.contains(event.target)) return;
    const isOnMenu = event.target === contentRef.current || event.target.matches(ITEM_SELECTOR);

    if (isSubMenu && isOnMenu && event.key === 'ArrowLeft') {
      event.preventDefault();
      closeMenu(event);
    } else if (event.target === contentRef.current && _.includes(['ArrowDown', 'ArrowUp'], event.key)) {
      event.preventDefault();
      const items = getFocusableNodes(contentRef.current, {
        accept: (node) => node.matches(ITEM_SELECTOR) && node.getAttribute('aria-disabled') !== 'true',
      });
      (event.key === 'ArrowDown' ? _.head(items) : _.last(items))?.focus({ preventScroll: true });
    }
  };

  return (
    <div
      {...expandDts(dts)}
      ref={contentRef}
      id={contentId}
      role="menu"
      aria-labelledby={triggerId}
      tabIndex={-1}
      onKeyDownCapture={(event) => {
        pressedKeyRef.current = event.key;
      }}
      onKeyDown={onKeyDown}
      className={classNames('aui--dropdown-content', className)}
    >
      {children}
    </div>
  );
};

const DropdownMenuContent = ({ children, className, placement, modifiers, dts }) => {
  const { menus, triggerRef, isSubMenu, open, onOpenChange, closeMenu } = useDropdownMenu();
  invariant(triggerRef, 'DropdownMenu: Did you forget to wrap your menu with <DropdownMenu /> ?');
  forbiddenChildrenInvariant(children);

  const handleOpenChange = (isOpen, event) => {
    if (isOpen) {
      onOpenChange(true, event);
    } else if (event.key === 'Escape') {
      closeMenu(event);
    } else if (event.type === 'mousedown') {
      const clickedIndex = _.findLastIndex(
        menus,
        (menu) => menu.triggerRef.current?.contains(event.target) || menu.contentRef.current?.contains(event.target)
      );
      menus[clickedIndex + 1].onOpenChange(false, event);
    } else {
      onOpenChange(false, event);
    }
  };

  return (
    <Popover
      isMenu
      triggers="click"
      triggerRef={triggerRef}
      isOpen={open}
      onOpenChange={handleOpenChange}
      modifiers={modifiers}
      placement={placement ?? (isSubMenu ? 'right-start' : 'bottom-start')}
      popoverClassNames="aui--dropdown-popover"
      arrowStyles={{ display: 'none' }}
      popoverContent={
        _.isFunction(children) ? (
          (args) => (
            <DropdownMenuList className={className} dts={dts}>
              {children(args)}
            </DropdownMenuList>
          )
        ) : (
          <DropdownMenuList className={className} dts={dts}>
            {children}
          </DropdownMenuList>
        )
      }
    />
  );
};

const DropdownMenuItem = ({ children, onClick, disabled = false, className, dts, ...rest }) => {
  const { closeRootMenu, closeOnItemClick } = useDropdownMenu();

  return (
    <button
      type="button"
      {...rest}
      role="menuitem"
      disabled={disabled}
      className={classNames('aui--dropdown-item', { 'is-disabled': disabled }, className)}
      onClick={(event) => {
        if (!_.isFunction(onClick)) return;
        onClick(event);
        if (closeOnItemClick) closeRootMenu(event);
      }}
      {...expandDts(dts)}
    >
      {children}
    </button>
  );
};

const DropdownMenuCheckboxGroup = ({ children, onChange, className, ...rest }) => {
  forbiddenChildrenInvariant(children);
  const closeOnSelect = useCloseOnSelect();

  return (
    <CheckboxGroup
      {...rest}
      className={classNames('aui--dropdown-checkbox-group', className)}
      onChange={(...args) => {
        onChange?.(...args);
        closeOnSelect();
      }}
    >
      {children}
    </CheckboxGroup>
  );
};

const DropdownMenuCheckbox = ({ className, onChange, ...rest }) => {
  const isGrouped = !_.isEmpty(useCheckboxGroup());
  const closeOnSelect = useCloseOnSelect();
  const Component = isGrouped ? CheckboxGroup.Item : Checkbox;

  return (
    <Component
      role="menuitemcheckbox"
      {...rest}
      onChange={
        isGrouped
          ? onChange
          : (...args) => {
              onChange?.(...args);
              closeOnSelect();
            }
      }
      className={classNames('aui--dropdown-item', className)}
    />
  );
};

const DropdownMenuCheckboxAll = ({ className, values, ...rest }) => (
  <CheckboxGroup.All
    role="menuitemcheckbox"
    {...rest}
    values={values}
    className={classNames('aui--dropdown-item', className)}
  />
);

const DropdownMenuRadioGroup = ({ name, value, onChange, className, dts, children, ...rest }) => {
  forbiddenChildrenInvariant(children);
  const closeOnSelect = useCloseOnSelect();

  const onGroupChange = (nextValue) => {
    onChange(nextValue);
    closeOnSelect();
  };

  return (
    <RadioGroupProvider name={name} value={value} onChange={onGroupChange} variant="default">
      <div {...rest} role="group" className={classNames('aui--dropdown-radio-group', className)} {...expandDts(dts)}>
        {children}
      </div>
    </RadioGroupProvider>
  );
};

const DropdownMenuRadio = ({ className, ...rest }) => (
  <Radio role="menuitemradio" {...rest} className={classNames('aui--dropdown-item', className)} />
);

const DropdownMenuLabel = ({ children, className, ...rest }) => (
  <div {...rest} className={classNames('aui--dropdown-label', className)}>
    {children}
  </div>
);

const DropdownMenuDivider = ({ className }) => (
  <div role="separator" className={classNames('aui--dropdown-divider', className)} />
);

const DropdownMenuItemContainer = ({ children, className, ...rest }) => (
  <div {...rest} className={classNames('aui--dropdown-container', className)}>
    {children}
  </div>
);

const DropdownMenuGroup = ({
  children,
  className,
  defaultCollapsed = false,
  collapsible = false,
  title,
  id,
  ...rest
}) => {
  forbiddenChildrenInvariant(children);
  const generatedId = React.useId();
  const labelId = id ?? generatedId;
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed);

  if (collapsible) {
    return (
      <Panel
        isCollapsed={isCollapsed}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={classNames('aui--dropdown-group', className)}
        id={`panel-${_.kebabCase(title)}`}
        title={title}
      >
        {children}
      </Panel>
    );
  }

  return (
    <div
      {...rest}
      role="group"
      aria-labelledby={title ? labelId : undefined}
      className={classNames('aui--dropdown-group', className)}
    >
      {title && <DropdownMenuLabel id={labelId}>{title}</DropdownMenuLabel>}
      {children}
    </div>
  );
};

DropdownMenu.propTypes = {
  /**
   * Initial open state. Changing it opens or closes the menu.
   */
  defaultOpen: PropTypes.bool,
  /**
   * Closes the menu when an item with an onClick handler is clicked.
   * Also applies to checkboxes and radios changed by a click or Enter; Space changes them without closing the menu.
   * Submenus inherit it from their parent menu. Defaults to true.
   */
  closeOnItemClick: PropTypes.bool,
  /**
   * Called with the event that opened the menu.
   */
  onOpen: PropTypes.func,
  /**
   * Called with the event that closed the menu, when there is one.
   */
  onClose: PropTypes.func,
  /**
   * Renders a menu nested in another menu as a submenu: its trigger becomes a menu item,
   * ArrowRight opens it and ArrowLeft closes it.
   */
  submenu: PropTypes.bool,
  /**
   * Opens the menu from this element instead of `DropdownMenu.Trigger`.
   * The element gets no ARIA attributes, so only use it when `DropdownMenu.Trigger` is not feasible.
   */
  triggerRef: PropTypes.shape({ current: elementPropType }),
  /**
   * The trigger's id. Generated when not given.
   */
  triggerId: PropTypes.string,
  /**
   * The menu's id. Generated when not given.
   */
  contentId: PropTypes.string,
  /**
   * A render function may be used, which receives the dropdown context.
   * Notably: `open` state, `closeMenu()` function, `triggerRef`, `contentRef`.
   */
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.func]),
};

DropdownMenuTrigger.propTypes = { ...Button.propTypes };

DropdownMenuContent.propTypes = {
  /**
   * The menu items, or a render function that receives Popper's `{ update }`.
   */
  children: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
  /**
   * Adds additional class names to the menu.
   */
  className: PropTypes.string,
  /**
   * Adds `data-test-selector` to the menu.
   */
  dts: PropTypes.string,
  /**
   * Defaults to `bottom-start`, or `right-start` for a submenu.
   */
  placement: PropTypes.oneOf(popoverPlacements),
  /**
   * Popper modifiers.
   */
  modifiers: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
};

DropdownMenuItem.propTypes = {
  /**
   * The item's content.
   */
  children: PropTypes.node,
  /**
   * Prevents the item from being focused or clicked.
   */
  disabled: PropTypes.bool,
  /**
   * Adds additional class names to the item.
   */
  className: PropTypes.string,
  /**
   * Adds `data-test-selector` to the item.
   */
  dts: PropTypes.string,
  /**
   * Called with the click event. The menu then closes unless `closeOnItemClick` is false.
   */
  onClick: PropTypes.func,
};

DropdownMenuCheckboxGroup.propTypes = { ...CheckboxGroup.propTypes };
DropdownMenuCheckbox.propTypes = { ...Checkbox.propTypes };
DropdownMenuCheckboxAll.propTypes = { ...CheckboxGroup.All.propTypes };
DropdownMenuRadio.propTypes = { ...Radio.propTypes };

DropdownMenuRadioGroup.propTypes = {
  /**
   * The value of the selected radio. Use an empty string when none is selected.
   */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  /**
   * The name given to every radio input in the group.
   */
  name: PropTypes.string.isRequired,
  /**
   * Called with the selected radio's value. The menu then closes unless `closeOnItemClick` is false.
   */
  onChange: PropTypes.func.isRequired,
  /**
   * The `DropdownMenu.Radio` items.
   */
  children: PropTypes.node.isRequired,
  /**
   * Adds additional class names to the group.
   */
  className: PropTypes.string,
  /**
   * Adds `data-test-selector` to the group.
   */
  dts: PropTypes.string,
};

DropdownMenuLabel.propTypes = {
  /**
   * Adds additional class names to the label.
   */
  className: PropTypes.string,
  /**
   * The label's content.
   */
  children: PropTypes.node,
};

DropdownMenuItemContainer.propTypes = {
  /**
   * Adds additional class names to the container.
   */
  className: PropTypes.string,
  /**
   * The container's content.
   */
  children: PropTypes.node,
};

DropdownMenuDivider.propTypes = {
  /**
   * Adds additional class names to the divider.
   */
  className: PropTypes.string,
};

DropdownMenuGroup.propTypes = {
  /**
   * Adds additional class names to the group.
   */
  className: PropTypes.string,
  /**
   * The group's items.
   */
  children: PropTypes.node,
  /**
   * The id of the group's title. Generated when not given.
   */
  id: PropTypes.string,
  /**
   * Renders the group as a collapsible panel component
   */
  collapsible: PropTypes.bool,
  /**
   * Starts a collapsible group collapsed.
   */
  defaultCollapsed: PropTypes.bool,
  /**
   * The group's heading.
   * Title must be used if collapsible is true
   */
  title: PropTypes.string,
};

DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.CheckboxGroup = DropdownMenuCheckboxGroup;
DropdownMenu.Checkbox = DropdownMenuCheckbox;
DropdownMenu.CheckboxAll = DropdownMenuCheckboxAll;
DropdownMenu.RadioGroup = DropdownMenuRadioGroup;
DropdownMenu.Radio = DropdownMenuRadio;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Divider = DropdownMenuDivider;
DropdownMenu.ItemContainer = DropdownMenuItemContainer;
DropdownMenu.Group = DropdownMenuGroup;
DropdownMenu.useDropdownMenu = useDropdownMenu;

export default DropdownMenu;
