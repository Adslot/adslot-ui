import fs from 'fs';
import path from 'path';
import _ from 'lodash';
import packageJson from '../package.json';

const root = path.resolve(__dirname, '..');
const docs = ['README.md', 'RELEASE.md', 'system/README.md', ...fs.globSync('www/**/*.mdx', { cwd: root })];

const documentedScripts = (doc) =>
  _.flatMap(
    [
      ...fs
        .readFileSync(path.join(root, doc), 'utf8')
        .matchAll(/\bnpm (?:run |(?=start\b|test\b))([\w:-]+)(?:<([\w|]+)>)?/g),
    ],
    ([, script, alternatives]) => _.map(_.split(alternatives, '|'), (alternative) => script + alternative)
  );

describe('documented npm scripts', () => {
  it.each(docs)('%s only runs scripts that package.json defines', (doc) => {
    expect(_.difference(documentedScripts(doc), _.keys(packageJson.scripts))).toEqual([]);
  });

  it('reads every command README.md documents', () => {
    expect(documentedScripts('README.md')).toEqual(['deps', 'start', 'dist', 'lint', 'test', 'coverage', 'svgo']);
  });

  it('reads every command RELEASE.md documents', () => {
    expect(documentedScripts('RELEASE.md')).toEqual([
      'release:major',
      'release:minor',
      'release:patch',
      'preversion',
      'version',
      'dist',
      'build',
      'postversion',
    ]);
  });
});
