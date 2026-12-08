import _ from 'lodash';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
import { themes, popoverPlacements, popoverStrategies } from './constants';
import WithRef from './WithRef';
import usePopover from './usePopover';
import DismissibleFocusTrap from '../DismissibleFocusTrap';
import { getFocusableNodes } from '../../focus';
import { elementPropType } from '../../prop-types/elementPropType';
import './styles.css';

const triggerPropTypes = PropTypes.oneOf(['click', 'hover', 'focus', 'disabled']);

const openPopovers = [];

const Popover = ({
  theme = 'light',
  title,
  children,
  className,
  dts,
  popoverContent,
  popperRef,
  popoverClassNames,
  wrapperStyles,
  getContainer,
  arrowStyles,
  placement = 'auto',
  strategy = 'absolute',
  modifiers,
  triggers: triggersProp = 'hover',
  isOpen = false,
  onOpenChange,
  delayShow = 0,
  delayHide = 0,
  contentHoverable = false,
  isMenu = false,
  triggerRef: triggerRefProp,
  anchorRef,
  onClickOutside,
}) => {
  const {
    triggerRef,
    triggerProps,
    refElement,
    isOpen: isPopoverOpen,
    openedOnHover,
    closePopover,
    onClickOutside: onMenuClickOutside,
    contentProps,
    hasHoverRegion,
    hasFocusTrigger,
  } = usePopover({
    triggers: _.castArray(triggersProp),
    triggerRef: triggerRefProp,
    anchorRef,
    isMenu,
    isOpen,
    onClickOutside,
    onOpenChange,
    contentHoverable,
    delayHide,
    delayShow,
  });

  const elementClass = classnames('aui--popover-element', className);
  const triggersDisabled = _.includes(_.castArray(triggersProp), 'disabled');
  const popperElementRef = React.useRef(null);

  const onPopperRef = React.useCallback(
    (element) => {
      popperElementRef.current = element;
      popperRef?.(element);
    },
    [popperRef]
  );

  React.useEffect(() => {
    if (!isPopoverOpen || triggersDisabled) return undefined;

    const onKeyDown = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented || _.last(openPopovers) !== onKeyDown) return;
      const triggerElement = triggerRef.current;
      if (triggerElement && popperElementRef.current?.contains(document.activeElement)) {
        (_.head(getFocusableNodes(triggerElement)) || triggerElement).focus();
      }
      closePopover(event);
      event.preventDefault();
    };

    openPopovers.push(onKeyDown);
    // a menu closes on Escape through its DismissibleFocusTrap, so it only takes its place in the stack
    if (!isMenu) document.addEventListener('keydown', onKeyDown);
    return () => {
      _.pull(openPopovers, onKeyDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isPopoverOpen, triggersDisabled, isMenu, closePopover, triggerRef]);

  const renderMenuContent = (args) => (
    <DismissibleFocusTrap focusOnMount={!openedOnHover} onClickOutside={onMenuClickOutside} onEscape={closePopover}>
      {_.isFunction(popoverContent) ? popoverContent(args) : popoverContent}
    </DismissibleFocusTrap>
  );

  return (
    <>
      {triggerRefProp ? (
        children
      ) : (
        <span
          ref={triggerRef}
          data-testid="popover-element"
          className={elementClass}
          tabIndex={hasFocusTrigger ? -1 : undefined}
          {...triggerProps}
        >
          {children}
        </span>
      )}
      <WithRef
        popoverClassNames={popoverClassNames}
        wrapperStyles={wrapperStyles}
        dts={dts}
        title={title}
        theme={theme}
        popoverContent={isMenu ? renderMenuContent : popoverContent}
        refElement={refElement}
        getContainer={getContainer}
        arrowStyles={arrowStyles}
        placement={placement}
        strategy={strategy}
        modifiers={modifiers}
        isOpen={isPopoverOpen}
        popperRef={onPopperRef}
        hasHoverRegion={hasHoverRegion}
        {...contentProps}
      />
    </>
  );
};

Popover.propTypes = {
  theme: PropTypes.oneOf(themes),
  title: PropTypes.node,
  className: PropTypes.string,
  popoverClassNames: PropTypes.string,
  /**
   * Delay in ms before the hover trigger opens the popover.
   */
  delayShow: PropTypes.number,
  /**
   * Delay in ms before leaving the hover trigger, or hoverable content, closes the popover.
   */
  delayHide: PropTypes.number,
  /**
   * With the hover trigger, keeps the popover open while its content is hovered,
   * and closes it after `delayHide` once the content is left.
   * A `delayHide` of at least 200 gives the pointer time to reach the content.
   */
  contentHoverable: PropTypes.bool,
  /**
   * Treats the content as an interactive menu. When opened by click or keyboard,
   * the first tabbable element in it is focused and Tab is kept inside it.
   * Escape closes it and gives focus back to the element that had it before.
   * A click outside closes it, and focus moves to the clicked element, or to the document body if that is not focusable.
   * When opened on hover, focus is left where it is.
   * The hover trigger also opens the menu on click, and the focus trigger is ignored.
   * Without `isMenu`, a click outside leaves the popover open.
   */
  isMenu: PropTypes.bool,
  /**
   * Called when a trigger, Escape or a click outside opens or closes the popover.
   * Not called when `isOpen` changes.
   * @param {boolean} isOpen the new open state
   * @param {Event} event the DOM event that caused the change
   */
  onOpenChange: PropTypes.func,
  /**
   * Called with the mousedown event when an `isMenu` popover is clicked outside of its content and trigger.
   * Return `false` to keep the popover open.
   * Either way, focus moves to the clicked element, or to the document body if that is not focusable.
   */
  onClickOutside: PropTypes.func,
  /**
   *  arrow css styles, mainly for positioning the arrow
   */
  arrowStyles: PropTypes.object,
  wrapperStyles: PropTypes.object,
  modifiers: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
  placement: PropTypes.oneOf(popoverPlacements),
  strategy: PropTypes.oneOf(popoverStrategies),
  popoverContent: PropTypes.oneOfType([PropTypes.node, PropTypes.func]).isRequired,
  /**
   * The trigger. Optional when `triggerRef` is set.
   */
  children: PropTypes.node,
  triggers: PropTypes.oneOfType([triggerPropTypes, PropTypes.arrayOf(triggerPropTypes)]),
  isOpen: PropTypes.bool,
  getContainer: PropTypes.func,
  popperRef: PropTypes.func,
  /**
   * Positions the popover against this element instead of the trigger.
   */
  anchorRef: PropTypes.shape({ current: elementPropType }),
  /**
   * Listens for the triggers on this element instead of wrapping `children` in a span.
   */
  triggerRef: PropTypes.shape({ current: elementPropType }),
  dts: PropTypes.string,
};

Popover.WithRef = WithRef;

export default Popover;
