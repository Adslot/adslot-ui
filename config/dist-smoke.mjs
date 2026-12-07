import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire, findPackageJSON } from 'node:module';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import _ from 'lodash';
import React from 'react';
import { renderToString } from 'react-dom/server';

const require = createRequire(import.meta.url);
const cjsPath = fileURLToPath(new URL('../dist/adslot-ui.cjs', import.meta.url));
const esmPath = fileURLToPath(new URL('../dist/adslot-ui.js', import.meta.url));
const cssPath = fileURLToPath(new URL('../dist/adslot-ui.css', import.meta.url));
const srcDir = fileURLToPath(new URL('../src/', import.meta.url));
const rootDir = fileURLToPath(new URL('../', import.meta.url));

const publishedSubpaths = {
  'adslot-ui/package.json': 'package.json',
  'adslot-ui/dist/adslot-ui.css': 'dist/adslot-ui.css',
  'adslot-ui/src/styles/variable.css': 'src/styles/variable.css',
  'adslot-ui/system': 'system/tokens/styles/tokens.css',
  'adslot-ui/system/tokens/styles/tokens.css': 'system/tokens/styles/tokens.css',
  'adslot-ui/system/tokens/color.json': 'system/tokens/color.json',
  'adslot-ui/system/tokens/font.json': 'system/tokens/font.json',
  'adslot-ui/system/tokens/borderRadius.json': 'system/tokens/borderRadius.json',
  'adslot-ui/system/internal/index.js': 'system/internal/index.js',
  'adslot-ui/system/internal/variables.json': 'system/internal/variables.json',
};

const expectedExports = [
  'Accordion',
  'ActionPanel',
  'Alert',
  'AlertInput',
  'Anchor',
  'Avatar',
  'BorderedWell',
  'Breadcrumb',
  'Button',
  'ButtonGroup',
  'Card',
  'Carousel',
  'Checkbox',
  'CheckboxGroup',
  'ConfirmModal',
  'CountBadge',
  'DatePicker',
  'DropdownMenu',
  'Empty',
  'FilePicker',
  'FlexibleSpacer',
  'FormField',
  'FormGroup',
  'Grid',
  'GridCell',
  'GridRow',
  'HelpIconPopover',
  'ImageCropper',
  'InformationBox',
  'ListPicker',
  'ListPickerPure',
  'Nav',
  'NavItem',
  'OverlayLoader',
  'PageTitle',
  'PagedGrid',
  'Pagination',
  'Panel',
  'Paragraph',
  'Pill',
  'Popover',
  'PrettyDiff',
  'Radio',
  'RadioGroup',
  'RichTextEditor',
  'Search',
  'Select',
  'Skeleton',
  'Spinner',
  'SplitPane',
  'Statistic',
  'Stepper',
  'SvgSymbol',
  'Switch',
  'Tab',
  'Tabs',
  'Tag',
  'TextEllipsis',
  'TextInput',
  'Textarea',
  'Tile',
  'TileGrid',
  'Toast',
  'Totals',
  'TreePicker',
  'TreePickerGrid',
  'TreePickerNav',
  'TreePickerNode',
  'TreePickerSimplePure',
  'VerticalNav',
  'registerLocale',
  'useCheckboxGroup',
  'useTreePickerActions',
  'useTreePickerCurrentNode',
  'useTreePickerGetState',
  'useTreePickerNode',
  'useTreePickerNodes',
  'useTreePickerPaths',
  'useTreePickerSearch',
  'useTreePickerSlice',
];

const entries = {};

const renderers = {
  Carousel: (lib) => React.createElement(lib.Carousel, null, React.createElement('div', null, 'slide')),
  DatePicker: (lib) => React.createElement(lib.DatePicker, { onChange: _.noop }),
  Select: (lib) => React.createElement(lib.Select, { options: [{ value: 'a', label: 'A' }], onChange: _.noop }),
  'Select.Async': (lib) => React.createElement(lib.Select.Async, { loadOptions: _.noop, onChange: _.noop }),
};

describe('built entries', () => {
  before(async () => {
    globalThis.Element = class Element {};
    globalThis.HTMLElement = class HTMLElement extends globalThis.Element {};
    entries.cjs = require(cjsPath);
    entries.esm = await import(pathToFileURL(esmPath).href);
  });

  _.forEach(['cjs', 'esm'], (format) => {
    describe(format, () => {
      it('exports the expected names', () => {
        const names = _.without(_.keys(entries[format]), 'default', '__esModule');
        assert.deepEqual(_.sortBy(names), _.sortBy(expectedExports));
      });

      _.forEach(renderers, (createElement, name) => {
        it(`renders ${name}`, () => {
          assert.ok(_.size(renderToString(createElement(entries[format]))) > 0);
        });
      });
    });
  });

  it('binds every default-imported external to its real default export under native ESM', async () => {
    const source = readFileSync(esmPath, 'utf8');
    const specifiers = _.uniq(
      _.map([...source.matchAll(/^import\s+[\w$]+\s*(?:,\s*\{[^}]*\})?\s+from\s*["']([^"']+)["']/gm)], 1)
    );
    assert.ok(_.size(specifiers) > 0);
    const modules = await Promise.all(_.map(specifiers, (specifier) => import(specifier)));
    const namespaceDefaults = _.filter(specifiers, (_specifier, index) => _.get(modules[index], 'default.__esModule'));
    assert.deepEqual(namespaceDefaults, []);
  });

  it('bundles every dependency stylesheet the components import', () => {
    const css = readFileSync(cssPath, 'utf8');
    const stylesheets = _.uniq(
      _.flatMap(globSync('**/*.{js,jsx}', { cwd: srcDir }), (file) =>
        _.map([...readFileSync(`${srcDir}${file}`, 'utf8').matchAll(/^import\s+['"]([^'".][^'"]*\.css)['"]/gm)], 1)
      )
    );
    assert.ok(_.size(stylesheets) > 0);
    const missing = _.reject(stylesheets, (specifier) => {
      const source = _.replace(
        readFileSync(new URL(`../node_modules/${specifier}`, import.meta.url), 'utf8'),
        /\/\*[\s\S]*?\*\//g,
        ''
      );
      const firstClass = _.get(source.match(/\.([A-Za-z_][\w-]*)/), 1);
      return _.includes(css, `.${firstClass}`);
    });
    assert.deepEqual(missing, []);
  });

  it('keeps React internals and the JSX runtime external in the ESM entry', () => {
    const source = readFileSync(esmPath, 'utf8');
    assert.ok(!_.includes(source, '__SECRET_INTERNALS'));
    assert.ok(_.includes(source, 'react/jsx-runtime'));
  });
});

describe('package exports', () => {
  it('resolves the root entry per condition', () => {
    assert.equal(require.resolve('adslot-ui'), cjsPath);
    assert.equal(fileURLToPath(import.meta.resolve('adslot-ui')), esmPath);
  });

  _.forEach(publishedSubpaths, (file, specifier) => {
    it(`resolves ${specifier} for require and import`, () => {
      const expected = fileURLToPath(new URL(`../${file}`, import.meta.url));
      assert.equal(require.resolve(specifier), expected);
      assert.equal(fileURLToPath(import.meta.resolve(specifier)), expected);
    });
  });

  it('flags every published stylesheet as a side effect for its nearest package.json', () => {
    const stylesheets = _.flatMap(require('../package.json').files, (dir) =>
      globSync(`${dir}/**/*.css`, { cwd: rootDir })
    );
    assert.ok(_.includes(stylesheets, 'system/tokens/styles/tokens.css'));
    const treeShakable = _.reject(stylesheets, (file) => {
      const descriptionFile = findPackageJSON(pathToFileURL(`${rootDir}${file}`));
      const { sideEffects = true } = require(descriptionFile);
      const relativePath = path.relative(path.dirname(descriptionFile), `${rootDir}${file}`);
      return _.isBoolean(sideEffects)
        ? sideEffects
        : _.some(_.castArray(sideEffects), (pattern) =>
            path.matchesGlob(relativePath, _.includes(pattern, '/') ? path.normalize(pattern) : `**/${pattern}`)
          );
    });
    assert.deepEqual(treeShakable, []);
  });

  it('resolves every adslot-ui specifier the docs use', () => {
    const specifiers = _(globSync('www/**/*.mdx', { cwd: rootDir }))
      .concat('README.md', 'system/README.md')
      .flatMap((file) =>
        _.map([...readFileSync(`${rootDir}${file}`, 'utf8').matchAll(/['"](adslot-ui(?:\/[^'"\s]+)?)['"]/g)], 1)
      )
      .uniq()
      .value();
    assert.ok(_.size(specifiers) > 0);
    assert.deepEqual(
      _.filter(specifiers, (specifier) => _.isError(_.attempt(require.resolve, specifier))),
      []
    );
  });

  it('loads the token definition module as ESM without syntax detection', () => {
    const output = execFileSync(
      process.execPath,
      [
        '--no-experimental-detect-module',
        '--input-type=module',
        '--eval',
        "const { default: tokens } = await import('adslot-ui/system/internal/index.js'); process.stdout.write(JSON.stringify(tokens));",
      ],
      { cwd: rootDir, encoding: 'utf8' }
    );
    assert.deepEqual(_.sortBy(_.keys(JSON.parse(output))), ['borderRadius', 'color', 'font']);
  });
});
