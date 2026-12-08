import fs from 'fs';
import path from 'path';
import _ from 'lodash';
import postcss from 'postcss';

it('should hide the remove button only where hover can reveal it', () => {
  const root = postcss.parse(fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8'));
  const hidingRules = [];
  root.walkDecls('opacity', (decl) => {
    if (decl.value === '0' && _.includes(decl.parent.selector, 'file-sticker-close-button'))
      hidingRules.push(decl.parent);
  });

  expect(_.map(hidingRules, 'parent.params')).toEqual(['(hover: hover)']);
});
