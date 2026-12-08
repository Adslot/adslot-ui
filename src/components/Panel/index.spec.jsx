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
