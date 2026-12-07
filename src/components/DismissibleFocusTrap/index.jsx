import _ from 'lodash';
import React from 'react';
import PropTypes from 'prop-types';
import { getFocusableNodes } from '../../focus';
import useCallbackRef from '../../hooks/useCallbackRef';

const focusLayers = new Map();
let focusLayerCount = 0;

const nextFocusLayerOrder = () => {
  focusLayerCount += 1;
  return focusLayerCount;
};

const getTopLayer = (include) =>
  _(_.toArray(focusLayers.keys()))
    .filter((layer) => layer === include || layer.isConnected)
    .maxBy((layer) => focusLayers.get(layer));

const isHighestLayer = (element) => getTopLayer(element) === element;

const isFocusLost = () => !document.activeElement || document.activeElement === document.body;

const getTabbableNodes = (root) => getFocusableNodes(root, { tabbable: true });

const DismissibleFocusTrap = ({
  loop = true,
  focusOnMount = true,
  disabled = false,
  onEscape,
  onClickOutside,
  onTabExit,
  onShiftTabExit,
  onKeyDown,
  children,
  ...rest
}) => {
  const contentRef = React.useRef();
  const [layerOrder] = React.useState(nextFocusLayerOrder);
  const [initialFocus] = React.useState(() => (disabled ? null : document.activeElement));
  const onEscapeRef = useCallbackRef(onEscape);
  const onClickOutsideRef = useCallbackRef(onClickOutside);

  React.useEffect(() => {
    if (disabled) return undefined;
    const contentEl = contentRef.current;
    focusLayers.set(contentEl, layerOrder);
    const restoreFocusEl = initialFocus?.isConnected ? initialFocus : document.activeElement;

    if (focusOnMount && isHighestLayer(contentEl) && !contentEl.contains(document.activeElement)) {
      _.head(getTabbableNodes(contentEl))?.focus({ preventScroll: true });
    }

    return () => {
      const wasHighestLayer = isHighestLayer(contentEl);
      focusLayers.delete(contentEl);
      if (!focusOnMount || !wasHighestLayer || contentEl.isConnected || !isFocusLost()) return;

      const topLayer = getTopLayer();
      const target =
        !topLayer || topLayer.contains(restoreFocusEl) ? restoreFocusEl : _.head(getTabbableNodes(topLayer));
      target?.focus({ preventScroll: true });
    };
  }, [disabled, focusOnMount, layerOrder, initialFocus]);

  React.useEffect(() => {
    if (disabled) return undefined;
    const contentEl = contentRef.current;

    const onWindowKeyDown = (event) => {
      if (event.defaultPrevented || !isHighestLayer(contentEl)) return;

      if (event.key === 'Escape' && onEscapeRef.current) {
        onEscapeRef.current(event);
        event.preventDefault();
      } else if (event.key === 'Tab' && isFocusLost()) {
        const nodes = getTabbableNodes(contentEl);
        if (_.isEmpty(nodes)) return;
        event.preventDefault();
        (event.shiftKey ? _.last(nodes) : _.head(nodes)).focus();
      }
    };

    const onWindowMouseDown = (event) => {
      if (!onClickOutsideRef.current || event.defaultPrevented) return;
      if (contentEl.contains(event.target) || !isHighestLayer(contentEl)) return;
      onClickOutsideRef.current(event);
    };

    window.addEventListener('keydown', onWindowKeyDown);
    window.addEventListener('mousedown', onWindowMouseDown);
    return () => {
      window.removeEventListener('keydown', onWindowKeyDown);
      window.removeEventListener('mousedown', onWindowMouseDown);
    };
  }, [disabled, onEscapeRef, onClickOutsideRef]);

  const handleKeyDown = (event) => {
    onKeyDown?.(event);
    if (disabled || event.key !== 'Tab' || event.defaultPrevented) return;
    const nodes = getTabbableNodes(contentRef.current);
    if (_.isEmpty(nodes)) return;

    if (!event.shiftKey && document.activeElement === _.last(nodes)) {
      event.preventDefault();
      if (onTabExit) onTabExit(event, nodes);
      else if (loop) _.head(nodes).focus();
    } else if (event.shiftKey && document.activeElement === _.head(nodes)) {
      event.preventDefault();
      if (onShiftTabExit) onShiftTabExit(event, nodes);
      else if (loop) _.last(nodes).focus();
    }
  };

  return (
    <div {...rest} data-testid="focus-trap" ref={contentRef} onKeyDown={handleKeyDown}>
      {children}
    </div>
  );
};

DismissibleFocusTrap.propTypes = {
  /**
   * Tabbing past the last element moves focus to the first one, and vice-versa.
   * When false, focus stays on the first or last element.
   */
  loop: PropTypes.bool,
  /**
   * Focuses the first tabbable element on mount unless focus is already inside,
   * and gives focus back to the previously focused element on unmount.
   */
  focusOnMount: PropTypes.bool,
  /**
   * Turns off focus trapping, Escape and click outside handling.
   */
  disabled: PropTypes.bool,
  /**
   * Called with the keydown event when Escape is pressed and this is the topmost trap.
   * Not called when the event's default was already prevented.
   */
  onEscape: PropTypes.func,
  /**
   * Called with the mousedown event when the pointer goes down outside this topmost trap.
   * Not called when the event's default was already prevented.
   */
  onClickOutside: PropTypes.func,
  /**
   * Called with the keydown event and the tabbable elements when Tab is pressed on the last element.
   * Replaces the `loop` behaviour.
   */
  onTabExit: PropTypes.func,
  /**
   * Called with the keydown event and the tabbable elements when Shift+Tab is pressed on the first element.
   * Replaces the `loop` behaviour.
   */
  onShiftTabExit: PropTypes.func,
  /**
   * Called with the keydown event before the trap handles Tab.
   * Call `event.preventDefault()` to handle Tab yourself.
   */
  onKeyDown: PropTypes.func,
  /**
   * The content to trap focus in.
   */
  children: PropTypes.node,
};

export default DismissibleFocusTrap;
