import _ from 'lodash';
import React from 'react';
import useCallbackRef from '../../hooks/useCallbackRef';

const triggerEventProps = {
  click: 'onClick',
  focusin: 'onFocus',
  focusout: 'onBlur',
  mouseover: 'onMouseOver',
  mouseout: 'onMouseOut',
};

const whenCrossing = (listener) => (event) => {
  const { currentTarget, target, relatedTarget } = event;
  // React bubbles events from portalled children, whose targets are outside currentTarget
  if (!currentTarget.contains(target) || !currentTarget.contains(relatedTarget)) listener(event);
};

const subscribeToNothing = () => _.noop;

const usePopover = ({
  triggers,
  triggerRef: triggerRefProp,
  anchorRef,
  isMenu,
  isOpen,
  onClickOutside,
  onOpenChange,
  contentHoverable,
  delayHide,
  delayShow,
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(isOpen);
  const [prevIsOpen, setPrevIsOpen] = React.useState(isOpen);
  const [openedOnHover, setOpenedOnHover] = React.useState(false);
  const isOpenRef = React.useRef(isOpen);
  const delayRef = React.useRef();
  const triggerRefInternal = React.useRef(null);
  const triggerRef = triggerRefProp ?? triggerRefInternal;
  const onOpenChangeRef = useCallbackRef(onOpenChange);
  const onClickOutsideRef = useCallbackRef(onClickOutside);
  // inline snapshots make React re-read the refs after every commit, so late-mounting elements are picked up
  const triggerElement = React.useSyncExternalStore(subscribeToNothing, () => triggerRef.current, _.constant(null));
  const anchorElement = React.useSyncExternalStore(
    subscribeToNothing,
    () => anchorRef?.current ?? null,
    _.constant(null)
  );

  const isDisabled = _.includes(triggers, 'disabled');
  const hasClick = !isDisabled && _.includes(triggers, 'click');
  const hasHover = !isDisabled && _.includes(triggers, 'hover');
  // a menu gives focus back to its trigger on close, so opening it on focus would reopen it
  const hasFocus = !isDisabled && !isMenu && _.includes(triggers, 'focus');
  const isContentHoverable = hasHover && contentHoverable;

  const setOpen = React.useCallback(
    (nextIsOpen, event) => {
      clearTimeout(delayRef.current);
      if (isOpenRef.current === nextIsOpen) return;
      isOpenRef.current = nextIsOpen;
      setIsPopoverOpen(nextIsOpen);
      if (nextIsOpen) setOpenedOnHover(event.type === 'mouseover');
      onOpenChangeRef.current?.(nextIsOpen, event.nativeEvent ?? event);
    },
    [onOpenChangeRef]
  );

  const setOpenAfter = React.useCallback(
    (delay, nextIsOpen, event) => {
      clearTimeout(delayRef.current);
      if (!delay) {
        setOpen(nextIsOpen, event);
        return;
      }
      delayRef.current = setTimeout(() => setOpen(nextIsOpen, event), delay);
    },
    [setOpen]
  );

  const closePopover = React.useCallback((event) => setOpen(false, event), [setOpen]);

  const onMenuClickOutside = React.useCallback(
    (event) => {
      if (triggerRef.current?.contains(event.target)) return;
      if (onClickOutsideRef.current?.(event) !== false) setOpen(false, event);
    },
    [onClickOutsideRef, setOpen, triggerRef]
  );

  const triggerListeners = React.useMemo(
    () =>
      _.pickBy({
        click: hasClick
          ? (event) => setOpen(!isOpenRef.current, event)
          : hasHover && isMenu && ((event) => setOpen(true, event)),
        focusin: hasFocus && ((event) => setOpen(true, event)),
        focusout: hasFocus && ((event) => setOpen(false, event)),
        mouseover: hasHover && whenCrossing((event) => setOpenAfter(delayShow, true, event)),
        mouseout: hasHover && whenCrossing((event) => setOpenAfter(delayHide, false, event)),
      }),
    [delayHide, delayShow, hasClick, hasFocus, hasHover, isMenu, setOpen, setOpenAfter]
  );

  React.useEffect(() => () => clearTimeout(delayRef.current), [triggerListeners]);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen !== isPopoverOpen) {
      setIsPopoverOpen(isOpen);
      setOpenedOnHover(false);
    }
  }

  React.useEffect(() => {
    if (isOpenRef.current === isOpen) return;
    clearTimeout(delayRef.current);
    isOpenRef.current = isOpen;
  }, [isOpen]);

  React.useEffect(() => {
    if (!triggerRefProp || !triggerElement) return undefined;

    _.forEach(triggerListeners, (listener, type) => triggerElement.addEventListener(type, listener));
    return () => {
      _.forEach(triggerListeners, (listener, type) => triggerElement.removeEventListener(type, listener));
    };
  }, [triggerElement, triggerListeners, triggerRefProp]);

  return {
    triggerRef,
    triggerProps: _.mapKeys(triggerListeners, (_listener, type) => triggerEventProps[type]),
    refElement: anchorElement ?? triggerElement,
    isOpen: isPopoverOpen,
    openedOnHover,
    closePopover,
    onClickOutside: onMenuClickOutside,
    contentProps: _.pickBy({
      onMouseOver: isContentHoverable && ((event) => setOpen(true, event)),
      onMouseOut: isContentHoverable && whenCrossing((event) => setOpenAfter(delayHide, false, event)),
    }),
    hasHoverRegion: isContentHoverable,
    hasFocusTrigger: hasFocus,
  };
};

export default usePopover;
