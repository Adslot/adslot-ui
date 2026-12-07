import _ from 'lodash';

/**
 * Get classNames for a component.
 *
 * @param  {Array} {classSuffixes The list of classSuffixes to add classes for.
 * @param  {Object} suffixOptions The boolean values to add classes for when true.
 * @param  {String} componentClass} The name of the component to add to each suffix.
 * @return {String} the string of classes to use in the component.
 */
export const classSuffixHelper = ({ classSuffixes, suffixOptions, componentClass }) => {
  const internalSuffixes = _.compact(classSuffixes);

  _.forEach(suffixOptions, (value, optionName) => {
    if (value) internalSuffixes.push(_.kebabCase(optionName));
  });

  if (_.isEmpty(internalSuffixes)) return '';

  return _.map(internalSuffixes, (suffix) => ` ${componentClass}-${suffix}`).join('');
};

// A DTS is an attribute which attaches a selector to a component so E2Es can locate and navigate through the DOM.
// expandDts converts a string to an object for ES6 expansion as <img {...expandDts(dtsString)} />
export const expandDts = (dtsString) => (dtsString ? { 'data-test-selector': dtsString } : {});

export const getButtonProps = (onClick, ariaLabel, disabled) => {
  if (!_.isFunction(onClick)) return {};
  if (disabled) return _.omitBy({ role: 'button', 'aria-disabled': true, 'aria-label': ariaLabel }, _.isUndefined);

  const onKeyDown = (event) => {
    // ignore key events from child elements so nested controls don't re-trigger the parent
    if (event.target !== event.currentTarget) return;
    if (!_.includes(['Enter', ' '], event.key)) return;
    event.preventDefault();
    onClick(event);
  };

  return _.omitBy({ role: 'button', tabIndex: 0, onKeyDown, 'aria-label': ariaLabel }, _.isUndefined);
};
