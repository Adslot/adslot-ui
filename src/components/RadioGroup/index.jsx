import _ from 'lodash';
import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import useArrowFocus from '../../hooks/useArrowFocus';
import { expandDts } from '../../utils';
import invariant from '../../invariant';
import '../RadioGroup/style.css';

const itemClass = 'aui--radio';

const RadioGroupContext = React.createContext({});

const RadioGroupProvider = ({ children, value, onChange, variant, name, registerValue }) => {
  const context = React.useMemo(
    () => ({
      value,
      onChange,
      variant,
      name,
      registerValue,
    }),
    [value, onChange, variant, name, registerValue]
  );
  return <RadioGroupContext.Provider value={context}>{children}</RadioGroupContext.Provider>;
};

export const useRadioGroup = () => React.useContext(RadioGroupContext);

const RadioGroup = ({
  name,
  value,
  onChange,
  orientation = 'vertical',
  className,
  dts,
  children,
  variant = 'default',
  inline,
  ...rest
}) => {
  invariant(!inline, 'RadioGroup: the inline prop has been replaced by orientation="vertical"');

  const ref = React.useRef();
  const itemValuesRef = React.useRef(new Map());

  const registerValue = React.useCallback((itemValue) => {
    itemValuesRef.current.set(_.toString(itemValue), itemValue);
    return () => itemValuesRef.current.delete(_.toString(itemValue));
  }, []);

  useArrowFocus({
    ref,
    // dataset values are always strings, so map back to the registered value to keep numeric values
    onFocus: (el) => onChange(itemValuesRef.current.get(el.dataset.auiValue) ?? el.dataset.auiValue),
    selector: `.${itemClass}[role=radio]`,
    loop: true,
    orientation,
  });

  return (
    <RadioGroupProvider value={value} onChange={onChange} variant={variant} name={name} registerValue={registerValue}>
      <div
        {...rest}
        data-testid="radio-group-wrapper"
        role={'radiogroup'}
        aria-orientation={orientation}
        className={classnames('aui--radio-group', className, {
          'is-vertical': orientation === 'vertical',
          'is-default': variant === 'default',
        })}
        {...expandDts(dts)}
        ref={ref}
      >
        {children}
      </div>
    </RadioGroupProvider>
  );
};

RadioGroup.propTypes = {
  /**
   * The value of the selected Radio. Use an empty string when none is selected.
   */
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  /**
   * The name given to every radio input in the group.
   */
  name: PropTypes.string.isRequired,
  /**
   * Called when a Radio is selected by click or keyboard.
   * @param {string|number} value - the selected Radio's value
   */
  onChange: PropTypes.func.isRequired,
  /**
   * Lays the radios out vertically or horizontally.
   * Up and Down arrow keys move the selection in a vertical group, Left and Right in a horizontal one.
   */
  orientation: PropTypes.oneOf(['vertical', 'horizontal']),
  /**
   * The Radio components of the group.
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
  /**
   * `box` shows each Radio as a bordered box, which can also show an `icon` and `text`.
   */
  variant: PropTypes.oneOf(['default', 'box']),
  /**
   * Sets the `id` of the group element.
   */
  id: PropTypes.string,
  /**
   *  @deprecated use orientation="horizontal" instead
   **/
  inline: PropTypes.bool,
};

export default RadioGroup;
