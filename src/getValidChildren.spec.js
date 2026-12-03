import _ from 'lodash';
import React from 'react';
import getValidChildren from './getValidChildren';

it('should drop null, false, strings and numbers', () => {
  const result = getValidChildren([null, false, undefined, 'text', 0, 7, <span key="a" />]);

  expect(result).toHaveLength(1);
  expect(result[0].type).toBe('span');
});

it('should flatten nested arrays', () => {
  const result = getValidChildren([<i key="a" />, [<b key="b" />, [<u key="c" />]]]);

  expect(_.map(result, 'type')).toEqual(['i', 'b', 'u']);
});

it('should keep elements in order with their keys', () => {
  const result = getValidChildren([<i key="first" />, null, <b key="second" />]);

  expect(_.map(result, 'type')).toEqual(['i', 'b']);
  expect(_.map(result, 'key')).toEqual(['.$first', '.$second']);
});

it('should return an empty array for no children', () => {
  expect(getValidChildren(undefined)).toEqual([]);
  expect(getValidChildren(null)).toEqual([]);
});
