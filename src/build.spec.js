import { isExternalDependency } from '../config/dist-externals';

describe('isExternalDependency', () => {
  it.each(['react', 'react-dom', 'lodash', 'moment', 'prop-types'])('externalises peer dependency %s', (id) => {
    expect(isExternalDependency(id)).toBe(true);
  });

  it.each([
    'lexical',
    '@lexical/react',
    'react-select',
    'react-datepicker',
    'react-popper',
    'react-slick',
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

  it.each(['date-fns', '@jest/globals', 'react-router-dom', 'lodash-es', './utils'])(
    'does not externalise %s',
    (id) => {
      expect(isExternalDependency(id)).toBe(false);
    }
  );
});
