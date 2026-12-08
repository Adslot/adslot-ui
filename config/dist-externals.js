import { readFileSync } from 'node:fs';
import { createRequire, findPackageJSON } from 'node:module';
import { pathToFileURL } from 'node:url';
import _ from 'lodash';
import pkg from '../package.json';

const externalPackages = _.concat(_.keys(pkg.peerDependencies), _.keys(pkg.dependencies));
const requireFromPackage = createRequire(new URL('../package.json', import.meta.url));

// dependency CSS must keep reaching dist/adslot-ui.css, so it is never externalised
export const isExternalDependency = (id) =>
  !_.endsWith(id, '.css') && _.some(externalPackages, (name) => id === name || _.startsWith(id, `${name}/`));

const isEsModuleFile = (file) =>
  _.endsWith(file, '.mjs') ||
  (_.endsWith(file, '.js') && JSON.parse(readFileSync(findPackageJSON(pathToFileURL(file)), 'utf8')).type === 'module');

// jest consumers cannot require() an ES module, so the CommonJS build bundles every dependency that resolves to one
export const isCommonJsDependency = _.memoize((id) => {
  if (!isExternalDependency(id)) return false;
  const file = _.attempt(requireFromPackage.resolve, id);
  return !_.isError(file) && !isEsModuleFile(file);
});
