import React from 'react';
import { render, screen, user } from 'testing';
import { classSuffixHelper } from '../../../utils';
import GridCell from '.';

const componentClass = 'grid-component-cell';
const getClassNames = (classSuffixes) => {
  const classNames = classSuffixHelper({ classSuffixes, componentClass });
  return `${componentClass}${classNames}`;
};

it('should have its component name as default className and no data-test-selector', () => {
  render(<GridCell />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass(componentClass);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveTextContent('');
  expect(screen.getByTestId('grid-cell-wrapper')).not.toHaveAttribute('data-test-selector');
});

it('should pass through children', () => {
  const children = (
    <div data-testid="grid-cell-children" className="test-class">
      Party town
    </div>
  );
  render(<GridCell>{children}</GridCell>);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass(componentClass);
  expect(screen.getByTestId('grid-cell-children')).toHaveClass('test-class');
  expect(screen.getByTestId('grid-cell-children')).toHaveTextContent('Party town');
});

it('should apply stretch class when stretch is true', () => {
  render(<GridCell stretch />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass(getClassNames(['stretch']));
});

it('should handle onClick when passed', async () => {
  const onClick = jest.fn();
  render(<GridCell onClick={onClick} />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass(getClassNames(['clickable']));
  await user.click(screen.getByTestId('grid-cell-wrapper'));
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should render as a focusable button and handle Enter and Space when onClick is passed', async () => {
  const onClick = jest.fn();
  render(<GridCell onClick={onClick} />);

  const wrapper = screen.getByTestId('grid-cell-wrapper');
  expect(wrapper).toHaveAttribute('role', 'button');
  expect(wrapper).toHaveAttribute('tabindex', '0');

  await user.tab();
  expect(wrapper).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(onClick).toHaveBeenCalledTimes(1);

  await user.keyboard('[Space]');
  expect(onClick).toHaveBeenCalledTimes(2);
});

it('should not render as a button when onClick is not passed', () => {
  render(<GridCell />);
  const wrapper = screen.getByTestId('grid-cell-wrapper');
  expect(wrapper).not.toHaveAttribute('role');
  expect(wrapper).not.toHaveAttribute('tabindex');
});

it('should name the button with aria-label when onClick is passed', () => {
  render(<GridCell onClick={jest.fn()} aria-label="Expand" />);
  expect(screen.getByRole('button', { name: 'Expand' })).toBeInTheDocument();
});

it('should not render aria-label or role when onClick is not passed', () => {
  render(<GridCell aria-label="Expand" />);
  const wrapper = screen.getByTestId('grid-cell-wrapper');
  expect(wrapper).not.toHaveAttribute('aria-label');
  expect(wrapper).not.toHaveAttribute('role');
});

it('should stay clickable but hidden and unfocusable when aria-hidden is passed with onClick', async () => {
  const onClick = jest.fn();
  render(<GridCell onClick={onClick} aria-hidden aria-label="Expand" />);

  const wrapper = screen.getByTestId('grid-cell-wrapper');
  expect(wrapper).toHaveAttribute('aria-hidden', 'true');
  expect(wrapper).toHaveClass(getClassNames(['clickable']));
  expect(wrapper).not.toHaveAttribute('role');
  expect(wrapper).not.toHaveAttribute('tabindex');
  expect(wrapper).not.toHaveAttribute('aria-label');

  await user.tab();
  expect(wrapper).not.toHaveFocus();
  await user.keyboard('[Enter][Space]');
  expect(onClick).not.toHaveBeenCalled();

  await user.click(wrapper);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should not render aria-hidden unless it is passed', () => {
  render(<GridCell onClick={jest.fn()} />);
  expect(screen.getByTestId('grid-cell-wrapper')).not.toHaveAttribute('aria-hidden');
});

it('should stay a focusable button without the clickable class when aria-busy and aria-disabled are passed', async () => {
  const onClick = jest.fn();
  render(<GridCell onClick={onClick} aria-busy aria-disabled aria-label="Expand" />);

  const wrapper = screen.getByRole('button', { name: 'Expand' });
  expect(wrapper).toHaveAttribute('aria-busy', 'true');
  expect(wrapper).toHaveAttribute('aria-disabled', 'true');
  expect(wrapper).toHaveAttribute('tabindex', '0');
  expect(wrapper).not.toHaveClass(getClassNames(['clickable']));

  await user.tab();
  expect(wrapper).toHaveFocus();
  await user.keyboard('[Enter]');
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should not render aria-busy or aria-disabled unless they are true', () => {
  const view = render(<GridCell onClick={jest.fn()} />);
  const wrapper = screen.getByTestId('grid-cell-wrapper');
  expect(wrapper).not.toHaveAttribute('aria-busy');
  expect(wrapper).not.toHaveAttribute('aria-disabled');

  view.rerender(<GridCell onClick={jest.fn()} aria-busy={false} aria-disabled={false} />);
  expect(wrapper).not.toHaveAttribute('aria-busy');
  expect(wrapper).not.toHaveAttribute('aria-disabled');
  expect(wrapper).toHaveClass(getClassNames(['clickable']));
});

it('should ignore key events from child elements', async () => {
  const onClick = jest.fn();
  render(
    <GridCell onClick={onClick}>
      <input aria-label="child input" />
    </GridCell>
  );

  screen.getByLabelText('child input').focus();
  await user.keyboard('[Enter][Space]');
  expect(onClick).not.toHaveBeenCalled();
});

it('should apply extra classes when passed classSuffixes', () => {
  render(<GridCell classSuffixes={['foo', 'bar']} />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass(getClassNames(['foo', 'bar']));
});

it('should apply extra classes and stretch when passed classSuffixes and stretch', () => {
  render(<GridCell stretch classSuffixes={['foo', 'bar']} />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass(getClassNames(['foo', 'bar', 'stretch']));
});

it('should apply data-test-selector', () => {
  render(<GridCell dts="this-has-data-test-selector" />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveAttribute('data-test-selector', 'this-has-data-test-selector');
});

it('should add custom classes when passed addonClassNames', () => {
  render(<GridCell addonClassNames={['addonClass1', 'addonClass2']} />);
  expect(screen.getByTestId('grid-cell-wrapper')).toHaveClass('grid-component-cell addonClass1 addonClass2');
});
