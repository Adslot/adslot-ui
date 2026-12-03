import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Pagination from '.';

const getWindow = () => _.map(screen.getByTestId('pagination-wrapper').children, (child) => child.textContent);
const getPageButton = (page) => screen.getByRole('button', { name: `Go to page ${page}` });
const getPrevButton = () => screen.getByRole('button', { name: 'Previous Page' });
const getNextButton = () => screen.getByRole('button', { name: 'Next Page' });
const getSeparators = () => screen.queryAllByTestId(/^pagination-(left|right)-ellipsis$/);

it('should render with default props', () => {
  render(<Pagination pageCount={10} onSelect={jest.fn()} />);

  expect(screen.getByTestId('pagination-wrapper')).toHaveClass('aui--pagination');
  expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(8);
  expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '...', '10', '']);

  expect(getPageButton(1)).toHaveClass('active');
  expect(getPageButton(1)).toHaveAttribute('aria-current', 'page');

  const separators = getSeparators();
  expect(separators).toHaveLength(1);
  expect(separators[0]).toHaveAttribute('aria-hidden', 'true');
  expect(separators[0]).toHaveTextContent('...');

  expect(getPrevButton()).toHaveClass('aui--pagination-hidden');
  expect(getNextButton()).not.toHaveClass('aui--pagination-hidden');
});

it('should show the active page as specified', () => {
  render(<Pagination activePage={2} pageCount={10} onSelect={jest.fn()} />);

  expect(getPageButton(2)).toHaveClass('active');
  expect(getPageButton(2)).toHaveAttribute('aria-current', 'page');
  expect(getPageButton(1)).not.toHaveClass('active');
  expect(getPageButton(1)).not.toHaveAttribute('aria-current');
});

it('should not show prev/next buttons as specified', () => {
  render(<Pagination prev={false} next={false} activePage={2} pageCount={10} onSelect={jest.fn()} />);

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(6);
  expect(screen.queryByRole('button', { name: 'Previous Page' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Next Page' })).not.toBeInTheDocument();
  _.forEach(screen.getAllByTestId('button-wrapper'), (button) =>
    expect(button).not.toHaveClass('aui--pagination-sides')
  );
});

it('should trigger select events when clicking pages', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={1} pageCount={10} onSelect={onSelect} />);

  await user.click(getPageButton(1));
  expect(onSelect).toHaveBeenLastCalledWith(1);

  await user.click(getPageButton(2));
  expect(onSelect).toHaveBeenLastCalledWith(2);

  await user.click(getPageButton(3));
  expect(onSelect).toHaveBeenLastCalledWith(3);

  await user.click(getPageButton(10));
  expect(onSelect).toHaveBeenLastCalledWith(10);

  expect(onSelect).toHaveBeenCalledTimes(4);
});

it('should trigger select events on every item when both separators show', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={4} pageCount={10} onSelect={onSelect} />);

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(7);
  expect(getSeparators()).toHaveLength(2);

  await user.click(getPrevButton());
  expect(onSelect).toHaveBeenLastCalledWith(3);

  await user.click(getPageButton(1));
  expect(onSelect).toHaveBeenLastCalledWith(1);

  await user.click(getPageButton(3));
  expect(onSelect).toHaveBeenLastCalledWith(3);

  await user.click(getPageButton(4));
  expect(onSelect).toHaveBeenLastCalledWith(4);

  await user.click(getPageButton(5));
  expect(onSelect).toHaveBeenLastCalledWith(5);

  await user.click(getPageButton(10));
  expect(onSelect).toHaveBeenLastCalledWith(10);

  await user.click(getNextButton());
  expect(onSelect).toHaveBeenLastCalledWith(5);

  expect(onSelect).toHaveBeenCalledTimes(7);
});

it('should show all pages and trigger select events when pageCount is 4', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={4} pageCount={4} onSelect={onSelect} />);

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(6);
  expect(getSeparators()).toHaveLength(0);
  expect(getNextButton()).toHaveClass('aui--pagination-hidden');

  await user.click(getPrevButton());
  expect(onSelect).toHaveBeenLastCalledWith(3);

  await user.click(getPageButton(1));
  expect(onSelect).toHaveBeenLastCalledWith(1);

  await user.click(getPageButton(2));
  expect(onSelect).toHaveBeenLastCalledWith(2);

  await user.click(getPageButton(3));
  expect(onSelect).toHaveBeenLastCalledWith(3);

  await user.click(getPageButton(4));
  expect(onSelect).toHaveBeenLastCalledWith(4);

  expect(onSelect).toHaveBeenCalledTimes(5);
});

it('should show all pages when pageCount is 5 and update on rerender', async () => {
  const onSelect = jest.fn();
  const view = render(<Pagination activePage={1} pageCount={5} onSelect={onSelect} />);

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(7);
  expect(getSeparators()).toHaveLength(0);

  await user.click(getNextButton());
  expect(onSelect).toHaveBeenLastCalledWith(2);

  view.rerender(<Pagination activePage={5} pageCount={5} onSelect={onSelect} />);
  expect(getNextButton()).toHaveClass('aui--pagination-hidden');

  await user.click(getPrevButton());
  expect(onSelect).toHaveBeenLastCalledWith(4);

  await user.click(getPageButton(5));
  expect(onSelect).toHaveBeenLastCalledWith(5);

  expect(onSelect).toHaveBeenCalledTimes(3);
});

it('should trigger select events when clicking prev and next', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={5} pageCount={10} onSelect={onSelect} />);

  await user.click(getPrevButton());
  expect(onSelect).toHaveBeenLastCalledWith(4);

  await user.click(getNextButton());
  expect(onSelect).toHaveBeenLastCalledWith(6);

  expect(onSelect).toHaveBeenCalledTimes(2);
});

it('should not call onSelect beyond the page boundaries', async () => {
  const onSelect = jest.fn();
  const view = render(<Pagination activePage={1} pageCount={10} onSelect={onSelect} />);

  expect(getPrevButton()).toHaveClass('aui--pagination-hidden');
  await user.click(getPrevButton());
  expect(onSelect).not.toHaveBeenCalled();

  view.rerender(<Pagination activePage={10} pageCount={10} onSelect={onSelect} />);
  expect(getNextButton()).toHaveClass('aui--pagination-hidden');
  await user.click(getNextButton());
  expect(onSelect).not.toHaveBeenCalled();
});

it('should clamp an out-of-range activePage into the page range', () => {
  const view = render(<Pagination activePage={99} pageCount={10} onSelect={jest.fn()} />);

  expect(getWindow()).toEqual(['', '1', '...', '6', '7', '8', '9', '10', '']);
  expect(getPageButton(10)).toHaveAttribute('aria-current', 'page');

  view.rerender(<Pagination activePage={-5} pageCount={10} onSelect={jest.fn()} />);
  expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '...', '10', '']);
  expect(getPageButton(1)).toHaveAttribute('aria-current', 'page');
});

it('should render a custom separator node', () => {
  render(
    <Pagination
      activePage={4}
      pageCount={10}
      separator={<span data-testid="custom-separator">~</span>}
      onSelect={jest.fn()}
    />
  );

  expect(getWindow()).toEqual(['', '1', '~', '3', '4', '5', '~', '10', '']);
  expect(screen.getAllByTestId('custom-separator')).toHaveLength(2);
  _.forEach(getSeparators(), (separator) => expect(separator).toHaveAttribute('aria-hidden', 'true'));
});

it('should render page 2 as a page button when the separator is the number 2', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={1} pageCount={10} separator={2} onSelect={onSelect} />);

  expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '2', '10', '']);
  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(8);
  expect(getSeparators()).toHaveLength(1);

  await user.click(getPageButton(2));
  expect(onSelect).toHaveBeenCalledWith(2);
});

it('should set aria-current only on the active page', () => {
  render(<Pagination activePage={3} pageCount={10} onSelect={jest.fn()} />);

  expect(getPageButton(3)).toHaveAttribute('aria-current', 'page');
  expect(getPageButton(1)).not.toHaveAttribute('aria-current');
  expect(getPageButton(4)).not.toHaveAttribute('aria-current');
});

it('should keep focus on the page button when the window shifts', async () => {
  const onSelect = jest.fn();
  const view = render(<Pagination activePage={4} pageCount={10} onSelect={onSelect} />);

  await user.click(getPageButton(5));
  expect(onSelect).toHaveBeenCalledWith(5);
  expect(getPageButton(5)).toHaveFocus();

  view.rerender(<Pagination activePage={5} pageCount={10} onSelect={onSelect} />);

  expect(getPageButton(5)).toHaveFocus();
  expect(getPageButton(5)).toHaveAttribute('aria-current', 'page');
});

describe('page windows', () => {
  it('should show only the end separator when the active page is near the start', () => {
    render(<Pagination activePage={1} pageCount={10} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '...', '10', '']);
    expect(getSeparators()).toHaveLength(1);
  });

  it('should show only the start separator when the active page is near the end', () => {
    render(<Pagination activePage={10} pageCount={10} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '...', '6', '7', '8', '9', '10', '']);
    expect(getSeparators()).toHaveLength(1);
  });

  it('should show both separators when the active page is in the middle', () => {
    render(<Pagination activePage={4} pageCount={10} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '...', '3', '4', '5', '...', '10', '']);
    expect(getSeparators()).toHaveLength(2);
  });

  it.each([
    [3, ['', '1', '2', '3', '4', '5', '...', '10', '']],
    [4, ['', '1', '...', '3', '4', '5', '...', '10', '']],
    [7, ['', '1', '...', '6', '7', '8', '...', '10', '']],
    [8, ['', '1', '...', '6', '7', '8', '9', '10', '']],
  ])('should mirror the separator windows at page %i of 10', (activePage, expectedWindow) => {
    render(<Pagination activePage={activePage} pageCount={10} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(expectedWindow);
  });

  it.each([
    [4, ['', '1', '2', '3', '4', '5', '6', '7', '...', '12', '']],
    [5, ['', '1', '...', '3', '4', '5', '6', '7', '...', '12', '']],
    [8, ['', '1', '...', '6', '7', '8', '9', '10', '...', '12', '']],
    [9, ['', '1', '...', '6', '7', '8', '9', '10', '11', '12', '']],
  ])('should mirror the separator windows at page %i of 12 with siblingCount 2', (activePage, expectedWindow) => {
    render(<Pagination activePage={activePage} pageCount={12} siblingCount={2} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(expectedWindow);
  });

  it('should show every page without separators up to the window size', () => {
    const { rerender } = render(<Pagination activePage={1} pageCount={7} onSelect={jest.fn()} />);
    expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '6', '7', '']);

    rerender(<Pagination activePage={1} pageCount={8} onSelect={jest.fn()} />);
    expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '...', '8', '']);
  });

  it('should identify the start and end separators', () => {
    render(<Pagination activePage={5} pageCount={10} onSelect={jest.fn()} />);

    expect(screen.getByTestId('pagination-left-ellipsis')).toBeInTheDocument();
    expect(screen.getByTestId('pagination-right-ellipsis')).toBeInTheDocument();
  });

  it('should render no sibling pages when siblingCount is 0', () => {
    render(<Pagination activePage={5} pageCount={10} siblingCount={0} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '...', '5', '...', '10', '']);
  });

  it('should render two sibling pages when siblingCount is 2', () => {
    render(<Pagination activePage={5} pageCount={10} siblingCount={2} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '...', '3', '4', '5', '6', '7', '...', '10', '']);
  });

  it('should render a single page when pageCount is 1', async () => {
    const onSelect = jest.fn();
    render(<Pagination pageCount={1} onSelect={onSelect} />);

    expect(getWindow()).toEqual(['', '1', '']);
    expect(getPrevButton()).toHaveClass('aui--pagination-hidden');
    expect(getNextButton()).toHaveClass('aui--pagination-hidden');

    await user.click(getPageButton(1));
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it('should render nothing when pageCount is below 1', () => {
    const { container } = render(<Pagination pageCount={0} onSelect={jest.fn()} />);

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByTestId('pagination-wrapper')).not.toBeInTheDocument();
  });
});

it('should name each pagination landmark', () => {
  render(
    <>
      <Pagination pageCount={3} onSelect={jest.fn()} />
      <Pagination pageCount={3} onSelect={jest.fn()} aria-label="Results pages" />
    </>
  );

  expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Results pages' })).toBeInTheDocument();
});
