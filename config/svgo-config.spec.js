import { optimize } from 'svgo';
import svgoConfig from '../svgo-config';

const doctype = '<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">';

const icon = `${doctype}<svg xmlns="http://www.w3.org/2000/svg" id="icon" width="16" height="16" viewBox="0 0 16 16"><linearGradient id="fill"><stop stop-color="red"/></linearGradient><path class="icon-path" fill="url(#fill)" d="M0 0h16v16H0z"/></svg>`;

describe('svgo config', () => {
  it('only configures plugins that preset-default provides', () => {
    jest.spyOn(console, 'warn');
    optimize(icon, { ...svgoConfig, multipass: true });
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('keeps the viewBox, doctype and prefixed ids while removing dimensions and classes', () => {
    expect(optimize(icon, { ...svgoConfig, multipass: true }).data).toBe(
      `${doctype}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><linearGradient id="prefix__a"><stop stop-color="red"/></linearGradient><path fill="url(#prefix__a)" d="M0 0h16v16H0z"/></svg>`
    );
  });
});
