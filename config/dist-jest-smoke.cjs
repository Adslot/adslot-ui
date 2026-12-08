const path = require('node:path');
const _ = require('lodash');
const expectedExports = require('./dist-expected-exports.json');

it('loads the CommonJS entry under jest and exports the expected names', () => {
  const adslotUi = require(path.join(__dirname, '../dist/adslot-ui.cjs'));
  const names = _.without(_.keys(adslotUi), 'default', '__esModule');
  expect(_.sortBy(names)).toEqual(_.sortBy(expectedExports));
});
