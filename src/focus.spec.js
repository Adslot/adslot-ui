import _ from 'lodash';
import React from 'react';
import { render, screen } from 'testing';
import { getFocusableNodes, isElementVisible } from './focus';

describe('isElementVisible()', () => {
  it('should work', () => {
    expect(isElementVisible(document.body)).toEqual(true);
  });

  it('should work with invalid element', () => {
    expect(isElementVisible({})).toEqual(false);
    expect(isElementVisible(null)).toEqual(false);
  });

  it('should treat hidden elements and their descendants as not visible', () => {
    render(
      <div>
        <button hidden>hidden attribute</button>
        <button style={{ display: 'none' }}>display none</button>
        <div style={{ visibility: 'hidden' }}>
          <button>hidden parent</button>
        </div>
        <button>visible</button>
      </div>
    );

    expect(isElementVisible(screen.getByText('hidden attribute'))).toEqual(false);
    expect(isElementVisible(screen.getByText('display none'))).toEqual(false);
    expect(isElementVisible(screen.getByText('hidden parent'))).toEqual(false);
    expect(isElementVisible(screen.getByText('visible'))).toEqual(true);
  });

  it('should only treat the summary of a closed details element as visible', () => {
    render(
      <>
        <details data-testid="closed">
          <summary>closed summary</summary>
          <button>closed content</button>
        </details>
        <details open>
          <summary>open summary</summary>
          <button>open content</button>
        </details>
      </>
    );

    expect(isElementVisible(screen.getByTestId('closed'))).toEqual(true);
    expect(isElementVisible(screen.getByText('closed summary'))).toEqual(true);
    expect(isElementVisible(screen.getByText('closed content'))).toEqual(false);
    expect(isElementVisible(screen.getByText('open summary'))).toEqual(true);
    expect(isElementVisible(screen.getByText('open content'))).toEqual(true);
  });
});

describe('getFocusableNodes()', () => {
  const Comp = () => (
    <div>
      <button data-testid="b1">B1</button>
      <button data-testid="b2">B2</button>
      <div data-testid="inner-div">
        <button data-testid="b3">B3</button>
      </div>
    </div>
  );

  it('should work', () => {
    render(<Comp />);
    const nodes = getFocusableNodes(document.body);
    expect(nodes).toHaveLength(3);
  });

  it('should start from opts.from', () => {
    render(<Comp />);
    const nodes = getFocusableNodes(document.body, { from: screen.getByTestId('b1') });
    expect(nodes).toHaveLength(2);
    expect(nodes[0]).toHaveAccessibleName('B2');
  });

  it('should reject opts.from when starting on it', () => {
    render(<Comp />);
    const nodes = getFocusableNodes(screen.getByTestId('inner-div'), { from: screen.getByTestId('inner-div') });
    expect(nodes).toHaveLength(0);
  });

  it('should leave out disabled, hidden and untabbable elements', () => {
    render(
      <div data-testid="root">
        <button>enabled</button>
        <button disabled>disabled</button>
        <button hidden>hidden</button>
        <input type="hidden" />
        <div tabIndex={-1}>programmatic</div>
        <div tabIndex={0}>tabbable div</div>
        <details>
          <summary>summary</summary>
          <button>inside closed details</button>
        </details>
      </div>
    );

    const root = screen.getByTestId('root');
    expect(_.map(getFocusableNodes(root), 'textContent')).toEqual([
      'enabled',
      'programmatic',
      'tabbable div',
      'summary',
    ]);
    expect(_.map(getFocusableNodes(root, { tabbable: true }), 'textContent')).toEqual([
      'enabled',
      'tabbable div',
      'summary',
    ]);
  });

  it('should leave out controls in a disabled fieldset, non-editable content and inert subtrees', () => {
    render(
      <div data-testid="root">
        <fieldset disabled>
          <legend>
            <button>in legend</button>
          </legend>
          <button>in disabled fieldset</button>
          <input aria-label="input in disabled fieldset" />
        </fieldset>
        <div contentEditable suppressContentEditableWarning>
          editable
        </div>
        <div contentEditable={false} suppressContentEditableWarning>
          read only
        </div>
        <div inert="">
          <button>inert</button>
        </div>
        <div tabIndex={0} disabled>
          div with disabled attribute
        </div>
      </div>
    );

    expect(_.map(getFocusableNodes(screen.getByTestId('root'), { tabbable: true }), 'textContent')).toEqual([
      'in legend',
      'editable',
      'div with disabled attribute',
    ]);
  });

  it('should work with opts.accept', () => {
    render(<Comp />);
    const nodes = getFocusableNodes(document.body, {
      accept: (node) => node === screen.getByTestId('b2'),
    });
    expect(nodes).toHaveLength(1);
    expect(nodes[0]).toHaveAccessibleName('B2');
  });
});
