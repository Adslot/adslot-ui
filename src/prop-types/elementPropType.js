import _ from 'lodash';

export const elementPropType = (props, propName, componentName) => {
  if (_.isNil(props[propName]) || _.isElement(props[propName])) return null;
  return new Error(`Invalid prop \`${propName}\` supplied to \`${componentName}\`, expected a DOM element.`);
};
