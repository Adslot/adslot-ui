import React from 'react';
import { render, screen, user } from 'testing';
import SvgSymbol from '.';
import invariant from '../../invariant';

jest.mock('../../invariant');

const encodedData =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiAxNiI+PGNpcmNsZSBjeD0iOCIgY3k9IjgiIHI9IjciLz48cGF0aCBkPSJNNi4wNyA2LjA3bDMuODYgMy44Nm0wLTMuODZMNi4wNyA5LjkzIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjEuNSIgZmlsbD0ibm9uZSIvPjwvc3ZnPg==';

it('should render with href', () => {
  render(<SvgSymbol />);
  expect(screen.getByTestId('svg-symbol-wrapper')).toHaveClass('aui--svg-symbol-component');
  expect(screen.queryByTestId('svg-symbol-img')).not.toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute('href', '');
});

it('should render with props', () => {
  const props = {
    classSuffixes: ['16', 'red'],
    href: '/assets/other-svg-symbols.svg#checklist-incomplete',
  };

  render(<SvgSymbol {...props} />);
  expect(screen.getByTestId('svg-symbol-wrapper')).toHaveClass(
    'aui--svg-symbol-component aui--svg-symbol-component-16 aui--svg-symbol-component-red'
  );
  expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute(
    'href',
    '/assets/other-svg-symbols.svg#checklist-incomplete'
  );
});

it('should render with base64 encoded data', () => {
  render(<SvgSymbol href={encodedData} isCircle={false} />);
  expect(screen.getByTestId('svg-symbol-img')).toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-img')).toHaveAttribute('src', encodedData);
  expect(screen.getByTestId('svg-symbol-img')).toHaveAttribute('alt', '');
});

it('should render as a keyboard-operable button when onClick is passed', async () => {
  const onClick = jest.fn();
  render(<SvgSymbol href={encodedData} onClick={onClick} aria-label="Open" />);

  const wrapper = screen.getByTestId('svg-symbol-wrapper');
  expect(wrapper).toHaveAttribute('role', 'button');
  expect(wrapper).toHaveAttribute('tabindex', '0');

  await user.tab();
  expect(wrapper).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(onClick).toHaveBeenCalledTimes(1);

  await user.keyboard('[Space]');
  expect(onClick).toHaveBeenCalledTimes(2);
});

it('should render the svg symbol as a button when onClick is passed', () => {
  render(<SvgSymbol href="foo#bar" onClick={jest.fn()} aria-label="Open" />);

  const wrapper = screen.getByTestId('svg-symbol-wrapper');
  expect(wrapper).toHaveAttribute('role', 'button');
  expect(wrapper).toHaveAttribute('tabindex', '0');
});

it.each([
  ['an svg', 'foo#bar'],
  ['an encoded', encodedData],
])('should require an aria-label when onClick is passed to %s symbol', (_kind, href) => {
  render(<SvgSymbol href={href} onClick={jest.fn()} />);
  expect(invariant).toHaveBeenCalledWith(false, 'SvgSymbol: an aria-label is required when onClick is set.');
});

it('should not require an aria-label when onClick is not passed', () => {
  render(<SvgSymbol href="foo#bar" />);
  expect(invariant).not.toHaveBeenCalledWith(false, expect.anything());
});

it('should not render as a button when onClick is not passed', () => {
  render(<SvgSymbol href="foo#bar" />);
  const wrapper = screen.getByTestId('svg-symbol-wrapper');
  expect(wrapper).not.toHaveAttribute('role');
  expect(wrapper).not.toHaveAttribute('tabindex');
});

it('should render with isCircle', () => {
  render(<SvgSymbol isCircle />);
  expect(screen.getByTestId('svg-symbol-is-circle')).toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-is-circle')).toHaveClass('aui--svg-symbol-component-circle');
  expect(screen.getByTestId('svg-symbol-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute('href', '');
});

it('should render with props including isCircle', () => {
  render(<SvgSymbol isCircle href="foo#bar" classSuffixes={['70']} />);
  expect(screen.getByTestId('svg-symbol-is-circle')).toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-is-circle')).toHaveClass(
    'aui--svg-symbol-component-circle aui--svg-symbol-component-circle-70'
  );
  expect(screen.getByTestId('svg-symbol-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-wrapper')).toHaveClass(
    'aui--svg-symbol-component aui--svg-symbol-component-70'
  );
  expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute('href', 'foo#bar');
});

it('should not render circle background with false isCircle', () => {
  render(<SvgSymbol isCircle={false} href="foo#bar" classSuffixes={['70']} />);
  expect(screen.queryByTestId('svg-symbol-is-circle')).not.toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-wrapper')).toHaveClass(
    'aui--svg-symbol-component aui--svg-symbol-component-70'
  );
  expect(screen.getByTestId('svg-symbol-use')).toHaveAttribute('href', 'foo#bar');
});

it('should render without a circle or suffix classes by default', () => {
  render(<SvgSymbol />);
  expect(screen.queryByTestId('svg-symbol-is-circle')).not.toBeInTheDocument();
  expect(screen.getByTestId('svg-symbol-wrapper').getAttribute('class').trim()).toEqual('aui--svg-symbol-component');
});

it('should name a clickable svg symbol with aria-label', () => {
  render(<SvgSymbol href="foo#bar" onClick={jest.fn()} aria-label="Open" />);
  expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
});

it('should name a clickable encoded svg symbol with aria-label', () => {
  render(<SvgSymbol href={encodedData} onClick={jest.fn()} aria-label="Open" />);
  expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
});

it('should not render aria-label or role when onClick is not passed', () => {
  render(<SvgSymbol href="foo#bar" aria-label="Open" />);
  const wrapper = screen.getByTestId('svg-symbol-wrapper');
  expect(wrapper).not.toHaveAttribute('aria-label');
  expect(wrapper).not.toHaveAttribute('role');
});
