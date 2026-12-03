import _ from 'lodash';
import pkg from '../package.json';

// Babel CJS packages whose default import is `exports.default`; Node-native ESM binds it to `module.exports`.
const inlinedPackages = ['react-slick'];

const externalPackages = _.difference(
  _.concat(_.keys(pkg.peerDependencies), _.keys(pkg.dependencies)),
  inlinedPackages
);

// dependency CSS must keep reaching dist/adslot-ui.css, so it is never externalised
export const isExternalDependency = (id) =>
  !_.endsWith(id, '.css') && _.some(externalPackages, (name) => id === name || _.startsWith(id, `${name}/`));
