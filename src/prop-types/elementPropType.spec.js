import React from 'react';
import { elementPropType } from './elementPropType';

const validate = (value) => elementPropType({ el: value }, 'el', 'Comp');

it('should accept DOM elements, null and undefined', () => {
  expect(validate(document.createElement('div'))).toBeNull();
  expect(validate(document.createElementNS('http://www.w3.org/2000/svg', 'svg'))).toBeNull();
  expect(validate(null)).toBeNull();
  expect(validate(undefined)).toBeNull();
});

it('should return an error for non-elements', () => {
  expect(validate({})).toBeInstanceOf(Error);
  expect(validate('div')).toBeInstanceOf(Error);
  expect(validate(<div />)).toBeInstanceOf(Error);
  expect(validate({}).message).toBe('Invalid prop `el` supplied to `Comp`, expected a DOM element.');
});
