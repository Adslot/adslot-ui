import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Pagination from '.';

const getWindow = () => _.map(screen.getByTestId('pagination-wrapper').children, (child) => child.textContent);
const getPageButton = (page) => screen.getByRole('button', { name: `Go to page ${page}` });
const getPrevButton = () => screen.getByRole('button', { name: 'Previous page' });
const getNextButton = () => screen.getByRole('button', { name: 'Next page' });
const getSeparators = () => screen.queryAllByTestId(/^pagination-(left|right)-ellipsis$/);
const getPageSequence = () =>
  _.map(_.slice(screen.getByTestId('pagination-wrapper').children, 1, -1), (child) =>
    child.hasAttribute('aria-hidden') ? null : _.toNumber(child.textContent)
  );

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

  expect(getPrevButton()).toBeDisabled();
  expect(getNextButton()).toBeEnabled();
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
  expect(screen.queryByRole('button', { name: 'Previous page' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Next page' })).not.toBeInTheDocument();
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
  render(<Pagination activePage={5} pageCount={10} onSelect={onSelect} />);

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(7);
  expect(getSeparators()).toHaveLength(2);

  await user.click(getPrevButton());
  expect(onSelect).toHaveBeenLastCalledWith(4);

  await user.click(getPageButton(1));
  expect(onSelect).toHaveBeenLastCalledWith(1);

  await user.click(getPageButton(4));
  expect(onSelect).toHaveBeenLastCalledWith(4);

  await user.click(getPageButton(5));
  expect(onSelect).toHaveBeenLastCalledWith(5);

  await user.click(getPageButton(6));
  expect(onSelect).toHaveBeenLastCalledWith(6);

  await user.click(getPageButton(10));
  expect(onSelect).toHaveBeenLastCalledWith(10);

  await user.click(getNextButton());
  expect(onSelect).toHaveBeenLastCalledWith(6);

  expect(onSelect).toHaveBeenCalledTimes(7);
});

it('should show all pages and trigger select events when pageCount is 4', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={4} pageCount={4} onSelect={onSelect} />);

  expect(screen.getAllByTestId('button-wrapper')).toHaveLength(6);
  expect(getSeparators()).toHaveLength(0);
  expect(getNextButton()).toBeDisabled();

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
  expect(getNextButton()).toBeDisabled();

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

it('should disable the arrows at the page boundaries and not call onSelect beyond them', async () => {
  const onSelect = jest.fn();
  const view = render(<Pagination activePage={1} pageCount={10} onSelect={onSelect} />);

  expect(getPrevButton()).toBeDisabled();
  expect(getNextButton()).toBeEnabled();
  await user.click(getPrevButton());
  expect(onSelect).not.toHaveBeenCalled();

  view.rerender(<Pagination activePage={10} pageCount={10} onSelect={onSelect} />);
  expect(getPrevButton()).toBeEnabled();
  expect(getNextButton()).toBeDisabled();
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

it('should truncate non-integer props to whole pages', async () => {
  const onSelect = jest.fn();
  render(<Pagination activePage={4.7} pageCount={10.9} siblingCount={1.5} onSelect={onSelect} />);

  expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '...', '10', '']);
  expect(getPageButton(4)).toHaveAttribute('aria-current', 'page');

  await user.click(getNextButton());
  expect(onSelect).toHaveBeenLastCalledWith(5);
});

it('should fall back to the first page and no siblings for NaN props', () => {
  const view = render(<Pagination activePage={NaN} pageCount={10} siblingCount={NaN} onSelect={jest.fn()} />);

  expect(getWindow()).toEqual(['', '1', '2', '3', '...', '10', '']);
  expect(getPageButton(1)).toHaveAttribute('aria-current', 'page');

  view.rerender(<Pagination pageCount={NaN} onSelect={jest.fn()} />);
  expect(screen.queryByTestId('pagination-wrapper')).not.toBeInTheDocument();
});

it('should render a custom separator node', () => {
  render(
    <Pagination
      activePage={5}
      pageCount={10}
      separator={<span data-testid="custom-separator">~</span>}
      onSelect={jest.fn()}
    />
  );

  expect(getWindow()).toEqual(['', '1', '~', '4', '5', '6', '~', '10', '']);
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

describe('arrow focus', () => {
  const PaginationDemo = ({ activePage: initialPage, ...props }) => {
    const [activePage, setActivePage] = React.useState(initialPage);

    return <Pagination {...props} activePage={activePage} onSelect={setActivePage} />;
  };

  it('should move focus to the active page when Next reaches the last page from the keyboard', async () => {
    render(<PaginationDemo activePage={8} pageCount={10} />);

    await user.tab({ shift: true });
    expect(getNextButton()).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(getPageButton(9)).toHaveAttribute('aria-current', 'page');
    expect(getNextButton()).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(getNextButton()).toBeDisabled();
    expect(getPageButton(10)).toHaveAttribute('aria-current', 'page');
    expect(getPageButton(10)).toHaveFocus();
  });

  it('should move focus to the active page when Prev reaches the first page from the keyboard', async () => {
    render(<PaginationDemo activePage={3} pageCount={10} />);

    await user.tab();
    expect(getPrevButton()).toHaveFocus();

    await user.keyboard(' ');
    expect(getPageButton(2)).toHaveAttribute('aria-current', 'page');
    expect(getPrevButton()).toHaveFocus();

    await user.keyboard(' ');
    expect(getPrevButton()).toBeDisabled();
    expect(getPageButton(1)).toHaveAttribute('aria-current', 'page');
    expect(getPageButton(1)).toHaveFocus();
  });

  it('should move focus to the active page when the page count shrinks to the active page', async () => {
    const onSelect = jest.fn();
    const view = render(<Pagination activePage={5} pageCount={10} onSelect={onSelect} />);

    await user.tab({ shift: true });
    expect(getNextButton()).toHaveFocus();

    view.rerender(<Pagination activePage={5} pageCount={5} onSelect={onSelect} />);
    expect(getNextButton()).toBeDisabled();
    expect(getPageButton(5)).toHaveAttribute('aria-current', 'page');
    expect(getPageButton(5)).toHaveFocus();
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('should not move focus when it is not on the arrow that becomes disabled', async () => {
    const renderWithOutsideButton = (activePage) => (
      <>
        <button>Outside</button>
        <Pagination activePage={activePage} pageCount={10} onSelect={jest.fn()} />
      </>
    );
    const view = render(renderWithOutsideButton(9));

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    view.rerender(renderWithOutsideButton(10));
    expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();

    await user.click(getPrevButton());
    view.rerender(renderWithOutsideButton(9));
    view.rerender(renderWithOutsideButton(10));
    expect(getPrevButton()).toHaveFocus();
  });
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
    render(<Pagination activePage={5} pageCount={10} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '...', '4', '5', '6', '...', '10', '']);
    expect(getSeparators()).toHaveLength(2);
  });

  it.each([
    [4, ['', '1', '2', '3', '4', '5', '...', '10', '']],
    [5, ['', '1', '...', '4', '5', '6', '...', '10', '']],
    [6, ['', '1', '...', '5', '6', '7', '...', '10', '']],
    [7, ['', '1', '...', '6', '7', '8', '9', '10', '']],
  ])('should mirror the separator windows at page %i of 10', (activePage, expectedWindow) => {
    render(<Pagination activePage={activePage} pageCount={10} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(expectedWindow);
  });

  it.each([
    [5, ['', '1', '2', '3', '4', '5', '6', '7', '...', '12', '']],
    [6, ['', '1', '...', '4', '5', '6', '7', '8', '...', '12', '']],
    [7, ['', '1', '...', '5', '6', '7', '8', '9', '...', '12', '']],
    [8, ['', '1', '...', '6', '7', '8', '9', '10', '11', '12', '']],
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
    render(<Pagination activePage={6} pageCount={12} siblingCount={2} onSelect={jest.fn()} />);

    expect(getWindow()).toEqual(['', '1', '...', '4', '5', '6', '7', '8', '...', '12', '']);
  });

  it('should treat a negative siblingCount as 0 and a large one as every page', () => {
    const view = render(<Pagination activePage={5} pageCount={10} siblingCount={-3} onSelect={jest.fn()} />);
    expect(getWindow()).toEqual(['', '1', '...', '5', '...', '10', '']);

    view.rerender(<Pagination activePage={5} pageCount={10} siblingCount={100} onSelect={jest.fn()} />);
    expect(getWindow()).toEqual(['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '']);
  });

  it.each([0, 1, 2])(
    'should keep a fixed-size window that never hides a single page with siblingCount %i',
    (siblingCount) => {
      _.forEach(_.range(1, 15), (pageCount) => {
        _.forEach(_.range(1, pageCount + 1), (activePage) => {
          const view = render(
            <Pagination activePage={activePage} pageCount={pageCount} siblingCount={siblingCount} onSelect={_.noop} />
          );
          const sequence = getPageSequence();
          const pages = _.reject(sequence, _.isNull);
          const separatorIndexes = _.filter(_.range(sequence.length), (index) => _.isNull(sequence[index]));
          const adjacentIndexes = _.filter(
            _.range(1, sequence.length),
            (index) => !_.isNull(sequence[index - 1]) && !_.isNull(sequence[index])
          );

          expect({
            activePage,
            pageCount,
            length: sequence.length,
            first: _.first(sequence),
            last: _.last(sequence),
            missingSiblings: _.difference(
              _.range(_.max([1, activePage - siblingCount]), _.min([pageCount, activePage + siblingCount]) + 1),
              pages
            ),
            nonConsecutiveNeighbours: _.reject(adjacentIndexes, (index) => sequence[index] - sequence[index - 1] === 1),
            singlePageSeparators: _.filter(
              separatorIndexes,
              (index) => sequence[index + 1] - sequence[index - 1] - 1 < 2
            ),
          }).toEqual({
            activePage,
            pageCount,
            length: _.min([pageCount, siblingCount * 2 + 5]),
            first: 1,
            last: pageCount,
            missingSiblings: [],
            nonConsecutiveNeighbours: [],
            singlePageSeparators: [],
          });

          view.unmount();
        });
      });
    }
  );

  it('should render a single page when pageCount is 1', async () => {
    const onSelect = jest.fn();
    render(<Pagination pageCount={1} onSelect={onSelect} />);

    expect(getWindow()).toEqual(['', '1', '']);
    expect(getPrevButton()).toBeDisabled();
    expect(getNextButton()).toBeDisabled();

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
