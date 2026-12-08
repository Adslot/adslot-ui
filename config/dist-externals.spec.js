import { isCommonJsDependency, isExternalDependency } from './dist-externals';

describe('isExternalDependency', () => {
  it.each(['react', 'react-dom', 'lodash', 'moment'])('externalises peer dependency %s', (id) => {
    expect(isExternalDependency(id)).toBe(true);
  });

  it.each([
    'lexical',
    '@lexical/react',
    'prop-types',
    'react-select',
    'react-datepicker',
    'react-popper',
    'react-toastify',
    'cropperjs',
    'diff-match-patch',
    'classnames',
    'ryze',
    'slick-carousel',
  ])('externalises dependency %s', (id) => {
    expect(isExternalDependency(id)).toBe(true);
  });

  it.each([
    'react/jsx-runtime',
    'react-dom/client',
    'react-select/async',
    'react-select/async-creatable',
    '@lexical/react/LexicalComposer',
    'lodash/map',
  ])('externalises subpath %s', (id) => {
    expect(isExternalDependency(id)).toBe(true);
  });

  it.each([
    'react-datepicker/dist/react-datepicker.css',
    'slick-carousel/slick/slick.css',
    'slick-carousel/slick/slick-theme.css',
    'react-toastify/dist/ReactToastify.css',
    'cropperjs/dist/cropper.css',
  ])('bundles dependency css %s', (id) => {
    expect(isExternalDependency(id)).toBe(false);
  });

  it('inlines react-slick so Node-native ESM reads its default export', () => {
    expect(isExternalDependency('react-slick')).toBe(false);
  });

  it.each(['date-fns', '@jest/globals', 'react-router-dom', 'lodash-es', './utils'])(
    'does not externalise %s',
    (id) => {
      expect(isExternalDependency(id)).toBe(false);
    }
  );
});

describe('isCommonJsDependency', () => {
  it.each(['react-select', 'react/jsx-runtime', 'react', 'lodash/map', 'ryze'])(
    'keeps %s external because it resolves to CommonJS',
    (id) => {
      expect(isCommonJsDependency(id)).toBe(true);
    }
  );

  it.each(['lexical', '@lexical/react/LexicalComposer', '@lexical/utils'])(
    'bundles %s because it resolves to an ES module',
    (id) => {
      expect(isCommonJsDependency(id)).toBe(false);
    }
  );

  it.each(['date-fns', '@preact/signals-core', './utils'])('bundles %s because it is not a dependency', (id) => {
    expect(isCommonJsDependency(id)).toBe(false);
  });

  it('bundles dependency css', () => {
    expect(isCommonJsDependency('react-datepicker/dist/react-datepicker.css')).toBe(false);
  });

  it('bundles a dependency subpath that require() cannot resolve', () => {
    expect(isCommonJsDependency('react-select/missing-subpath')).toBe(false);
  });
});
