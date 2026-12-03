import _ from 'lodash';

it('should load without DOM globals', () => {
  const { Element, HTMLElement } = global;
  delete global.Element;
  delete global.HTMLElement;
  try {
    expect(() => jest.isolateModules(() => require('.'))).not.toThrow();
  } finally {
    global.Element = Element;
    global.HTMLElement = HTMLElement;
  }
});

it('should resolve every named export', () => {
  const lib = require('.');

  expect(_.keys(lib)).not.toHaveLength(0);
  expect(_.keys(_.pickBy(lib, _.isNil))).toEqual([]);
});
