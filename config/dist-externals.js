import _ from 'lodash';
import pkg from '../package.json';

const externalPackages = _.concat(_.keys(pkg.peerDependencies), _.keys(pkg.dependencies));

// dependency CSS must keep reaching dist/adslot-ui.css, so it is never externalised
export const isExternalDependency = (id) =>
  !_.endsWith(id, '.css') && _.some(externalPackages, (name) => id === name || _.startsWith(id, `${name}/`));
