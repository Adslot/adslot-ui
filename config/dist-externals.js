import pkg from '../package.json';

const externalPackages = [...Object.keys(pkg.peerDependencies), ...Object.keys(pkg.dependencies)];

// dependency CSS must keep reaching dist/adslot-ui.css, so it is never externalised
export const isExternalDependency = (id) =>
  !id.endsWith('.css') && externalPackages.some((name) => id === name || id.startsWith(`${name}/`));
