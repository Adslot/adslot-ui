import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import _ from 'lodash';
import prettier from 'prettier';
import { optimize } from 'svgo';
import { transform } from '@svgr/core';
import jsx from '@svgr/plugin-jsx';
import svgoConfig from '../svgo-config.js';

const iconsDir = path.dirname(fileURLToPath(import.meta.url));
const [svgDir = path.join(iconsDir, 'src/svg'), outDir = path.join(iconsDir, 'src/react')] = process.argv.slice(2);

const template =
  (name) =>
  ({ componentName, jsx: svg }, { tpl }) => tpl`
import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

const ${componentName} = React.forwardRef(({ className, size = 16, ...props }, ref) => ${svg});

${componentName}.displayName = '${name}';

${componentName}.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  size: PropTypes.number,
};

export default ${componentName};
`;

const svgrConfig = {
  plugins: [jsx],
  svgProps: {
    ref: '{ref}',
    className: "{classnames('svg-icon', className)}",
    width: '{size}',
    height: '{size}',
  },
  replaceAttrValues: { '#5a5a5a': 'currentColor', '#333': 'currentColor' },
  jsx: { babelConfig: { generatorOpts: { jsescOption: { minimal: true } } } },
};

const prettierConfig = await prettier.resolveConfig(fileURLToPath(import.meta.url));
const format = (code, filepath) => prettier.format(code, { ...prettierConfig, filepath });

const files = _.sortBy(_.filter(await fs.readdir(svgDir), (file) => path.extname(file) === '.svg'));
const icons = _.sortBy(
  _.map(files, (file) => ({ file, name: _.upperFirst(_.camelCase(path.basename(file, '.svg'))) })),
  'name'
);

const collisions = _.filter(_.groupBy(icons, 'name'), (group) => group.length > 1);
if (!_.isEmpty(collisions)) {
  throw new Error(
    `SVG files map to the same component name: ${_.map(collisions, (group) => _.map(group, 'file').join(' & ')).join(', ')}`
  );
}

await fs.mkdir(outDir, { recursive: true });
const staleFiles = _.filter(await fs.readdir(outDir), (file) => path.extname(file) === '.jsx' || file === 'index.js');
await Promise.all(_.map(staleFiles, (file) => fs.rm(path.join(outDir, file))));

for (const { file, name } of icons) {
  const svgPath = path.join(svgDir, file);
  const { data } = optimize(await fs.readFile(svgPath, 'utf8'), { ...svgoConfig, path: svgPath, multipass: true });
  const code = await transform(data, { ...svgrConfig, template: template(name) }, { componentName: `Svg${name}` });
  const outPath = path.join(outDir, `${name}.jsx`);
  await fs.writeFile(outPath, await format(code, outPath));
}

const indexPath = path.join(outDir, 'index.js');
await fs.writeFile(
  indexPath,
  await format(_.map(icons, ({ name }) => `export { default as ${name} } from './${name}';`).join('\n'), indexPath)
);
