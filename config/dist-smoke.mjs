import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import _ from 'lodash';
import React from 'react';
import { renderToString } from 'react-dom/server';

const require = createRequire(import.meta.url);
const cjsPath = fileURLToPath(new URL('../dist/adslot-ui.cjs', import.meta.url));
const esmPath = fileURLToPath(new URL('../dist/adslot-ui.js', import.meta.url));
const cssPath = fileURLToPath(new URL('../dist/adslot-ui.css', import.meta.url));
const srcDir = fileURLToPath(new URL('../src/', import.meta.url));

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
