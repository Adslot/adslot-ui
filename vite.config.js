import { resolve } from 'path';
import _ from 'lodash';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import removeTestIdAttribute from 'rollup-plugin-jsx-remove-attributes';
import { isCommonJsDependency, isExternalDependency } from './config/dist-externals.js';

// the CommonJS build runs second and must not rewrite the stylesheet the ES build wrote
const dropStylesheets = {
  name: 'drop-stylesheets',
  enforce: 'post',
  generateBundle(_outputOptions, bundle) {
    _.forEach(_.keys(bundle), (fileName) => {
      if (_.endsWith(fileName, '.css')) delete bundle[fileName];
    });
  },
};

export default defineConfig(({ mode }) => {
  const isCommonJs = mode === 'cjs';

  return {
    plugins: [
      react(),
      svgr({
        svgrOptions: {
          exportType: 'default',
          ref: true,
          svgo: true,
          babel: false,
        },
        include: '**/*.svg',
      }),
      removeTestIdAttribute({ usage: 'vite' }),
      isCommonJs && dropStylesheets,
    ],
    build: {
      emptyOutDir: !isCommonJs,
      outDir: 'dist',
      minify: false,
      cssMinify: true,
      lib: {
        entry: resolve(__dirname, 'src/index.js'),
        name: 'AdslotUI',
        fileName: 'adslot-ui',
        formats: [isCommonJs ? 'cjs' : 'es'],
        cssFileName: 'adslot-ui',
      },
      rollupOptions: {
        external: isCommonJs ? isCommonJsDependency : isExternalDependency,
        output: { interop: 'auto' },
      },
    },
  };
});
