export default {
  '{src,www}/**/*.css': ['stylelint --fix'],
  '{src,www,config}/**/*.{cjs,mjs,js,json,jsx,ts,tsx,md,mdx,css}': ['prettier --write'],
  'src/**/*.ts': () => 'npm run type-check',
};
