import _ from 'lodash';
import React from 'react';

const getValidChildren = (children) => _.filter(React.Children.toArray(children), React.isValidElement);

export default getValidChildren;
