import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import _ from 'lodash';

const generator = path.join(__dirname, 'generate.js');

const readDir = (dir) =>
  _.fromPairs(_.map(fs.readdirSync(dir), (file) => [file, fs.readFileSync(path.join(dir, file), 'utf8')]));

const generate = (svgDir, outDir) => execFileSync(process.execPath, [generator, svgDir, outDir], { stdio: 'pipe' });

describe('icons/generate.js', () => {
  let tmpDir;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'icons-'));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const writeSvgs = (svgs) => {
    const svgDir = path.join(tmpDir, 'svg');
    fs.mkdirSync(svgDir);
    _.forEach(svgs, (content, file) => fs.writeFileSync(path.join(svgDir, file), content));
    return svgDir;
  };

  it('reproduces the committed components from icons/src/svg', () => {
    const outDir = path.join(tmpDir, 'react');
    generate(path.join(__dirname, 'src/svg'), outDir);

    expect(readDir(outDir)).toEqual(readDir(path.join(__dirname, 'src/react')));
  }, 60000);

  it('keeps referenced ids, prefixed with the file name', () => {
    const svgDir = writeSvgs({
      'clipped.svg':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><defs><clipPath id="clip"><rect width="8" height="16"/></clipPath></defs><path clip-path="url(#clip)" d="M0 0h16v16H0z"/></svg>',
    });
    const outDir = path.join(tmpDir, 'react');
    generate(svgDir, outDir);

    const code = fs.readFileSync(path.join(outDir, 'Clipped.jsx'), 'utf8');
    const [, id] = code.match(/clipPath="url\(#([^)]+)\)"/);
    expect(id).toMatch(/^clipped_svg__/);
    expect(code).toContain(`<clipPath id="${id}">`);
  }, 30000);

  it('keeps non-ASCII attribute values as written', () => {
    const svgDir = writeSvgs({
      'named.svg':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path data-name="Artboard – 1" d="M0 0h16v16H0z"/></svg>',
    });
    const outDir = path.join(tmpDir, 'react');
    generate(svgDir, outDir);

    expect(fs.readFileSync(path.join(outDir, 'Named.jsx'), 'utf8')).toContain('data-name="Artboard – 1"');
  }, 30000);

  it('exports every component from the index in name order', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M0 0h16v16H0z"/></svg>';
    const svgDir = writeSvgs({ 'zip.svg': svg, 'arrow-up.svg': svg, 'arrow.svg': svg, 'notes.txt': 'not an icon' });
    const outDir = path.join(tmpDir, 'react');
    generate(svgDir, outDir);

    expect(_.sortBy(fs.readdirSync(outDir))).toEqual(['Arrow.jsx', 'ArrowUp.jsx', 'Zip.jsx', 'index.js']);
    expect(fs.readFileSync(path.join(outDir, 'index.js'), 'utf8')).toBe(
      "export { default as Arrow } from './Arrow';\nexport { default as ArrowUp } from './ArrowUp';\nexport { default as Zip } from './Zip';\n"
    );
  }, 30000);

  it('removes components whose svg was deleted', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M0 0h16v16H0z"/></svg>';
    const svgDir = writeSvgs({ 'zip.svg': svg });
    const outDir = path.join(tmpDir, 'react');
    fs.mkdirSync(outDir);
    fs.writeFileSync(path.join(outDir, 'Removed.jsx'), 'export default null;\n');
    generate(svgDir, outDir);

    expect(_.sortBy(fs.readdirSync(outDir))).toEqual(['Zip.jsx', 'index.js']);
  }, 30000);

  it('fails when two svg files map to the same component name', () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M0 0h16v16H0z"/></svg>';
    const svgDir = writeSvgs({ 'bookmark-new.svg': svg, 'bookmark_new.svg': svg });
    const outDir = path.join(tmpDir, 'react');

    expect(() => generate(svgDir, outDir)).toThrow(/bookmark-new\.svg & bookmark_new\.svg/);
    expect(fs.existsSync(outDir)).toBe(false);
  }, 30000);
});
