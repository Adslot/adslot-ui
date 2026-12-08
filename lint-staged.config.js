export default {
  '{src,www}/**/*.css': ['stylelint --fix'],
  '{src,www,config,icons}/**/*.{cjs,mjs,js,json,jsx,ts,tsx,md,mdx,css}': ['prettier --write'],
  '{src,config}/**/*.{js,jsx,ts,tsx}': () => 'npm run type-check',
};
