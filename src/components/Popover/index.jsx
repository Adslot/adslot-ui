import _ from 'lodash';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { themes, popoverPlacements, popoverStrategies } from './constants';
import WithRef from './WithRef';
import './styles.css';

const triggerPropTypes = PropTypes.oneOf(['click', 'hover', 'focus', 'disabled']);

const openPopovers = [];

const FOCUSABLE_SELECTOR = 'a[href], button, input, select, textarea, [tabindex]';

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
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(isOpen);
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    setIsPopoverOpen(isOpen);
  }

  const closePopover = () => setIsPopoverOpen(false);

  const openPopover = () => setIsPopoverOpen(true);

  const togglePopover = () => setIsPopoverOpen(!isPopoverOpen);

  const onClick = () => togglePopover();

  const onFocus = () => openPopover();

  const onBlur = () => closePopover();

  const onMouseOver = () => openPopover();

  const onMouseOut = () => closePopover();

  const elementClass = classnames('aui--popover-element', className);
  const triggers = _.flattenDeep([triggersProp]);
  const triggersDisabled = _.includes(triggers, 'disabled');

  const [elementRef, setReferenceElement] = useState(null);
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
      if (popperElementRef.current?.contains(document.activeElement)) {
        (elementRef.querySelector(FOCUSABLE_SELECTOR) || elementRef).focus();
      }
      setIsPopoverOpen(false);
      event.preventDefault();
    };

    openPopovers.push(onKeyDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      _.pull(openPopovers, onKeyDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isPopoverOpen, triggersDisabled, elementRef]);

  return (
    <>
      <span
        data-testid="popover-element"
        className={elementClass}
        ref={setReferenceElement}
        {...(triggersDisabled
          ? {}
          : {
              ...(triggers.includes('click') ? { onClick } : {}),
              ...(triggers.includes('hover') ? { onMouseOver, onMouseOut } : {}),
              ...(triggers.includes('focus') ? { onFocus, onBlur, tabIndex: -1 } : {}),
            })}
      >
        {children}
      </span>
      <WithRef
        popoverClassNames={popoverClassNames}
        wrapperStyles={wrapperStyles}
        dts={dts}
        title={title}
        theme={theme}
        popoverContent={popoverContent}
        refElement={elementRef}
        getContainer={getContainer}
        arrowStyles={arrowStyles}
        placement={placement}
        strategy={strategy}
        modifiers={modifiers}
        isOpen={isPopoverOpen}
        popperRef={onPopperRef}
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
   *  arrow css styles, mainly for positioning the arrow
   */
  arrowStyles: PropTypes.object,
  wrapperStyles: PropTypes.object,
  modifiers: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
  placement: PropTypes.oneOf(popoverPlacements),
  strategy: PropTypes.oneOf(popoverStrategies),
  popoverContent: PropTypes.oneOfType([PropTypes.node, PropTypes.func]).isRequired,
  children: PropTypes.node.isRequired,
  triggers: PropTypes.oneOfType([triggerPropTypes, PropTypes.arrayOf(triggerPropTypes)]),
  isOpen: PropTypes.bool,
  getContainer: PropTypes.func,
  popperRef: PropTypes.func,
  dts: PropTypes.string,
};

Popover.WithRef = WithRef;

export default Popover;
