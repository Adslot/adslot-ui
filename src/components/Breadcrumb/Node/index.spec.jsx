import React from 'react';
import { render, screen, user } from 'testing';
import BreadcrumbNode from '.';

let node;
let onClick;

beforeEach(() => {
  node = { id: 'a', label: 'Canada' };
  onClick = jest.fn();
});

it('should render a link node', () => {
  const props = { isLast: false, onClick, node };
  render(<BreadcrumbNode {...props} />);

  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveClass('aui--breadcrumb-node aui--breadcrumb-node-link');
  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveTextContent('Canada');
});

it('should render a last node', async () => {
  const props = { isLast: true, onClick, node };
  render(<BreadcrumbNode {...props} />);

  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveClass('aui--breadcrumb-node');
  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveTextContent('Canada');
  await user.click(screen.getByTestId('breadcrumb-node-wrapper'));
  expect(onClick).toHaveBeenCalledTimes(0);
});

it('should trigger onClick when clicking a node', async () => {
  const props = { isLast: false, onClick: onClick, node };
  render(<BreadcrumbNode {...props} />);

  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveClass('aui--breadcrumb-node aui--breadcrumb-node-link');
  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveTextContent(node.label);

  await user.click(screen.getByTestId('breadcrumb-node-wrapper'));
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onClick).toHaveBeenCalledWith('a');
});

it('should render a link node as a focusable button', () => {
  render(<BreadcrumbNode isLast={false} onClick={onClick} node={node} />);

  const wrapper = screen.getByTestId('breadcrumb-node-wrapper');
  expect(wrapper).toHaveAttribute('role', 'button');
  expect(wrapper).toHaveAttribute('tabindex', '0');
  expect(wrapper).not.toHaveAttribute('aria-current');
  expect(wrapper).not.toHaveAttribute('aria-disabled');
});

it('should render a disabled link node as a disabled button outside the tab order', async () => {
  render(<BreadcrumbNode isLast={false} onClick={onClick} node={node} disabled />);

  const wrapper = screen.getByRole('button', { name: 'Canada' });
  expect(wrapper).toHaveAttribute('aria-disabled', 'true');
  expect(wrapper).not.toHaveAttribute('tabindex');

  await user.tab();
  expect(wrapper).not.toHaveFocus();

  await user.click(wrapper);
  expect(onClick).not.toHaveBeenCalled();
});

it('should render a disabled last node as the current page and not as a button', () => {
  render(<BreadcrumbNode isLast onClick={onClick} node={node} disabled />);

  const wrapper = screen.getByTestId('breadcrumb-node-wrapper');
  expect(wrapper).toHaveAttribute('aria-current', 'page');
  expect(wrapper).not.toHaveAttribute('role');
  expect(wrapper).not.toHaveAttribute('aria-disabled');
  expect(wrapper).not.toHaveAttribute('tabindex');
});

it('should trigger onClick when pressing Enter or Space on a link node', async () => {
  render(<BreadcrumbNode isLast={false} onClick={onClick} node={node} />);

  await user.tab();
  expect(screen.getByTestId('breadcrumb-node-wrapper')).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onClick).toHaveBeenCalledWith('a');

  await user.keyboard('[Space]');
  expect(onClick).toHaveBeenCalledTimes(2);
  expect(onClick).toHaveBeenCalledWith('a');
});

it('should render the last node with aria-current and not as a button, focusable outside the tab order', async () => {
  render(<BreadcrumbNode isLast onClick={onClick} node={node} />);

  const wrapper = screen.getByTestId('breadcrumb-node-wrapper');
  expect(wrapper).toHaveAttribute('aria-current', 'page');
  expect(wrapper).not.toHaveAttribute('role');
  expect(wrapper).toHaveAttribute('tabindex', '-1');

  await user.tab();
  expect(wrapper).not.toHaveFocus();
});
