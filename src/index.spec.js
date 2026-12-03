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
