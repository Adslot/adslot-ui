import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Panel from '.';
import SvgSymbol from '../SvgSymbol';
import PanelMocks from './mocks';

const { panel1, panel2, panel3 } = PanelMocks;

it('should render with defaults', () => {
  render(<Panel {...panel1} />);
  expect(screen.getByTestId('panel-wrapper')).toHaveClass('panel-component');

  expect(screen.getByTestId('panel-header')).toBeInTheDocument();
  expect(screen.getByTestId('panel-header')).toHaveClass('panel-component-header');
  expect(screen.getByTestId('panel-header')).toHaveTextContent('Panel 1');

  expect(screen.getByTestId('panel-content')).toBeInTheDocument();
  expect(screen.getByTestId('panel-content')).toHaveClass('panel-component-content');
  expect(screen.getByTestId('panel-content')).toBeEmptyDOMElement();
});

it('should render with props', () => {
  const icon = <SvgSymbol href="/assets/svg-symbols.svg#list" />;
  render(
    <Panel {...panel2} icon={icon}>
      {panel2.content}
    </Panel>
  );
  expect(screen.getByTestId('panel-wrapper')).toHaveClass('panel-component collapsed');
  expect(screen.getByTestId('panel-wrapper')).toHaveAttribute('data-test-selector', 'panel-2');

  expect(screen.getByTestId('panel-header')).toBeInTheDocument();
  expect(screen.getByTestId('panel-header')).toHaveClass('panel-component-header');

  expect(screen.getByTestId('panel-content')).toBeInTheDocument();
  expect(screen.getByTestId('panel-content')).toHaveClass('panel-component-content');
  expect(screen.getByTestId('panel-content')).toHaveTextContent('Panel 2 content');
});

it('should append custom class', () => {
  render(<Panel {...panel3}>{panel3.content}</Panel>);
  expect(screen.getByTestId('panel-wrapper')).toHaveClass('panel-component test-class-1 test-class-2');
});

it('should trigger onClick when clicking header', async () => {
  const callback = jest.fn();
  render(<Panel {...panel3} onClick={callback} />);

  expect(screen.getByTestId('panel-header')).toBeInTheDocument();
  expect(screen.getByTestId('panel-header')).toHaveClass('panel-component-header');

  await user.click(screen.getByTestId('panel-header'));
  expect(callback).toHaveBeenCalledTimes(1);
  expect(callback).toHaveBeenCalledWith('3');
});

it('should render the header as a button that the keyboard can activate', async () => {
  const callback = jest.fn();
  render(<Panel {...panel3} onClick={callback} />);

  expect(screen.getByRole('button', { name: panel3.title })).toHaveAttribute('type', 'button');

  await user.tab();
  expect(screen.getByTestId('panel-header')).toHaveFocus();
  await user.keyboard('[Enter]');
  expect(callback).toHaveBeenCalledWith('3');
});

it('should not throw when clicking header without onClick', async () => {
  render(<Panel id="1" title="Panel 1" />);
  await user.click(screen.getByTestId('panel-header'));
  expect(screen.getByTestId('panel-header')).toBeInTheDocument();
});

it('should mark the header as collapsed when onClick is passed', () => {
  render(<Panel {...panel3} />);

  expect(screen.getByTestId('panel-header')).toHaveAttribute('aria-expanded', 'false');
});

it('should trigger onClick when pressing Enter or Space on the header', async () => {
  const callback = jest.fn();
  render(<Panel {...panel3} onClick={callback} />);

  await user.tab();
  expect(screen.getByTestId('panel-header')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(callback).toHaveBeenCalledTimes(1);
  expect(callback).toHaveBeenCalledWith('3');

  await user.keyboard('[Space]');
  expect(callback).toHaveBeenCalledTimes(2);
  expect(callback).toHaveBeenCalledWith('3');
});

it('should not set aria-expanded on the header when onClick is not passed', () => {
  render(<Panel id="4" title="Panel 4" />);

  expect(screen.getByTestId('panel-header')).not.toHaveAttribute('aria-expanded');
});

it('should flip aria-expanded with isCollapsed when onClick is passed', () => {
  const { rerender } = render(<Panel id="4" title="Panel 4" onClick={jest.fn()} isCollapsed />);
  expect(screen.getByTestId('panel-header')).toHaveAttribute('aria-expanded', 'false');

  rerender(<Panel id="4" title="Panel 4" onClick={jest.fn()} isCollapsed={false} />);
  expect(screen.getByTestId('panel-header')).toHaveAttribute('aria-expanded', 'true');
});

describe('headerActions', () => {
  it('should render the actions in the header, outside the button that toggles the panel', async () => {
    const onClick = jest.fn();
    const onClear = jest.fn();
    render(
      <Panel {...panel3} onClick={onClick} headerActions={<button onClick={onClear}>Clear</button>}>
        {panel3.content}
      </Panel>
    );

    const toggle = screen.getByRole('button', { name: panel3.title });
    const clear = screen.getByRole('button', { name: 'Clear' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).not.toContainElement(clear);
    expect(screen.getByTestId('panel-header')).toBe(toggle);

    await user.click(clear);
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();

    await user.click(toggle);
    expect(onClick).toHaveBeenCalledWith('3');
  });

  it('should reach the toggle, then the actions, with the keyboard', async () => {
    render(<Panel {...panel3} headerActions={<button>Clear</button>} />);

    await user.tab();
    expect(screen.getByRole('button', { name: panel3.title })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Clear' })).toHaveFocus();
  });

  it('should keep the header markup when the actions are null', () => {
    const { rerender } = render(<Panel {...panel3} headerActions={<button>Clear</button>} />);
    const toggle = screen.getByTestId('panel-header');

    rerender(<Panel {...panel3} headerActions={null} />);
    expect(screen.getByTestId('panel-header')).toBe(toggle);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('should keep the focused toggle when the actions change from undefined to an element', async () => {
    const { rerender } = render(<Panel {...panel3} headerActions={undefined} />);
    await user.tab();
    const toggle = screen.getByRole('button', { name: panel3.title });
    expect(toggle).toHaveFocus();

    rerender(<Panel {...panel3} headerActions={<button>Clear</button>} />);
    expect(screen.getByRole('button', { name: panel3.title })).toBe(toggle);
    expect(toggle).toHaveFocus();
  });

  it('should mark the toggle expanded while the panel is open', () => {
    render(<Panel {...panel3} isCollapsed={false} headerActions={null} />);
    expect(screen.getByRole('button', { name: panel3.title })).toHaveAttribute('aria-expanded', 'true');
  });

  it.each([null, false, []])('should leave the actions container empty when the actions are %p', (actions) => {
    render(<Panel {...panel3} headerActions={actions} />);
    expect(screen.getByTestId('panel-wrapper').querySelector('.panel-component-header-actions')).toBeEmptyDOMElement();
  });

  it('should leave aria-expanded off when the panel has no onClick', () => {
    render(<Panel id="1" title="Panel 1" headerActions={null} />);
    expect(screen.getByRole('button', { name: 'Panel 1' })).not.toHaveAttribute('aria-expanded');
  });
});

describe('toggleOn chevron', () => {
  const title = (
    <label>
      <input type="radio" name="product" />
      Product A
    </label>
  );

  it('should toggle only from the chevron button, which is named by the title', async () => {
    const onClick = jest.fn();
    render(<Panel id="product-a" title={title} toggleOn="chevron" isCollapsed onClick={onClick} />);

    const radio = screen.getByRole('radio', { name: 'Product A' });
    const toggle = screen.getByRole('button', { name: 'Product A' });
    expect(toggle).not.toContainElement(radio);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByTestId('panel-header')).toBe(toggle);

    await user.click(radio);
    expect(radio).toBeChecked();
    expect(onClick).not.toHaveBeenCalled();

    await user.click(toggle);
    expect(onClick).toHaveBeenCalledWith('product-a');
  });

  it('should leave aria-expanded off the chevron when the panel has no onClick', () => {
    render(<Panel id="product-a" title={title} toggleOn="chevron" toggleLabel="Product A details" />);
    expect(screen.getByRole('button', { name: 'Product A details' })).not.toHaveAttribute('aria-expanded');
  });

  it('should name the chevron button with toggleLabel', () => {
    render(<Panel id="product-a" title={title} toggleOn="chevron" toggleLabel="Product A details" onClick={_.noop} />);

    expect(screen.getByRole('button', { name: 'Product A details' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('should reach the title, the actions, then the chevron, with the keyboard', async () => {
    const onClick = jest.fn();
    render(
      <Panel
        id="product-a"
        title={title}
        toggleOn="chevron"
        headerActions={<button>Remove</button>}
        onClick={onClick}
      />
    );

    await user.tab();
    expect(screen.getByRole('radio', { name: 'Product A' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Remove' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Product A' })).toHaveFocus();
    await user.keyboard('[Enter]');
    expect(onClick).toHaveBeenCalledWith('product-a');
  });
});
