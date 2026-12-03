import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Button from '../Button';
import './styles.css';

const inclusiveRange = (start, end) => _.range(start, end + 1);

const toPageItems = (pages) => _.map(pages, (page) => ({ type: 'page', page }));

const Pagination = ({
  className,
  activePage: activePageProp = 1,
  pageCount,
  siblingCount: siblingCountProp = 1,
  separator = '...',
  onSelect,
  prev = true,
  next = true,
  'aria-label': ariaLabel = 'Pagination',
}) => {
  const activePage = _.clamp(activePageProp, 1, pageCount);

  const pages = React.useMemo(() => {
    const siblingCount = _.clamp(siblingCountProp, 0, pageCount);
    // [first page] [separator] [sibling(s)] [activePage] [sibling(s)] [separator] [last page]
    const separatorCount = 2;
    const endsCount = 2;
    const centerCount = siblingCount * 2 + 1;
    const totalPageItems = centerCount + separatorCount;
    const totalItems = totalPageItems + endsCount;

    const offset = Math.floor(centerCount / 2);

    if (totalItems >= pageCount) {
      return toPageItems(inclusiveRange(1, pageCount));
    }

    const showLeftSeparator = activePage > offset + 2;
    const showRightSeparator = activePage < pageCount - (offset + 1);

    if (showLeftSeparator && !showRightSeparator) {
      const rightRange = inclusiveRange(pageCount - totalPageItems + 1, pageCount);
      return _.concat(
        [
          { type: 'page', page: 1 },
          { type: 'separator', key: 'pagination-left-ellipsis' },
        ],
        toPageItems(rightRange)
      );
    }

    if (!showLeftSeparator && showRightSeparator) {
      const leftRange = inclusiveRange(1, totalPageItems);
      return _.concat(toPageItems(leftRange), [
        { type: 'separator', key: 'pagination-right-ellipsis' },
        { type: 'page', page: pageCount },
      ]);
    }

    const centerRange = inclusiveRange(activePage - offset, activePage + offset);
    return _.concat(
      [
        { type: 'page', page: 1 },
        { type: 'separator', key: 'pagination-left-ellipsis' },
      ],
      toPageItems(centerRange),
      [
        { type: 'separator', key: 'pagination-right-ellipsis' },
        { type: 'page', page: pageCount },
      ]
    );
  }, [activePage, pageCount, siblingCountProp]);

  if (pageCount < 1) {
    return null;
  }

  const selectPreviousPage = () => {
    if (activePage > 1) {
      onSelect(activePage - 1);
    }
  };

  const selectNextPage = () => {
    if (activePage < pageCount) {
      onSelect(activePage + 1);
    }
  };

  return (
    <nav aria-label={ariaLabel} data-testid="pagination-wrapper" className={classnames('aui--pagination', className)}>
      {prev && (
        <Button
          variant="borderless"
          onClick={selectPreviousPage}
          className={classnames('aui--pagination-item', 'aui--pagination-sides', {
            'aui--pagination-hidden': activePage === 1,
          })}
          icon={<div className="previous-icon" />}
          aria-label="Previous Page"
        />
      )}

      {_.map(pages, (item) => {
        if (item.type === 'separator') {
          return (
            <div
              key={item.key}
              aria-hidden
              data-testid={item.key}
              className="aui--pagination-item aui--pagination-separator"
            >
              {separator}
            </div>
          );
        }

        const active = activePage === item.page;
        return (
          <Button
            key={item.page}
            variant={active ? 'solid' : 'borderless'}
            aria-current={active ? 'page' : undefined}
            color="default"
            onClick={() => onSelect(item.page)}
            className={classnames('aui--pagination-item', { active })}
            aria-label={`Go to page ${item.page}`}
          >
            {item.page}
          </Button>
        );
      })}

      {next && (
        <Button
          variant="borderless"
          onClick={selectNextPage}
          className={classnames('aui--pagination-item', 'aui--pagination-sides', {
            'aui--pagination-hidden': activePage === pageCount,
          })}
          icon={<div className="next-icon" />}
          aria-label="Next Page"
        />
      )}
    </nav>
  );
};

Pagination.propTypes = {
  className: PropTypes.string,
  /**
   * The currently active page
   */
  activePage: PropTypes.number,
  /**
   * The max page count
   */
  pageCount: PropTypes.number.isRequired,
  /**
   * The number of pages to show on either side of the current page
   */
  siblingCount: PropTypes.number,
  /**
   * separator for truncated pages
   */
  separator: PropTypes.node,
  /**
   * A callback function for when clicking on previous, next and pagination items
   */
  onSelect: PropTypes.func.isRequired,
  /**
   * The Prev Button is displayed or not
   */
  prev: PropTypes.bool,
  /**
   * The Next button is displayed or not
   */
  next: PropTypes.bool,
  /**
   * The accessible name of the pagination landmark, unique when a page has more than one pagination
   */
  'aria-label': PropTypes.string,
};

export default Pagination;
