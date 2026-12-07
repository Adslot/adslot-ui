import React from 'react';
import _ from 'lodash';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Button from '../Button';
import './styles.css';

const getPageItems = (activePage, pageCount, siblingCount) => {
  const itemCount = siblingCount * 2 + 5;

  if (pageCount <= itemCount) {
    return _.range(1, pageCount + 1);
  }

  const edgePageCount = itemCount - 2;

  if (activePage <= siblingCount + 3) {
    return [..._.range(1, edgePageCount + 1), 'right-ellipsis', pageCount];
  }

  if (activePage >= pageCount - siblingCount - 2) {
    return [1, 'left-ellipsis', ..._.range(pageCount - edgePageCount + 1, pageCount + 1)];
  }

  return [
    1,
    'left-ellipsis',
    ..._.range(activePage - siblingCount, activePage + siblingCount + 1),
    'right-ellipsis',
    pageCount,
  ];
};

const Pagination = ({
  className,
  activePage: activePageProp = 1,
  pageCount: pageCountProp,
  siblingCount = 1,
  separator = '...',
  onSelect,
  prev = true,
  next = true,
  'aria-label': ariaLabel = 'Pagination',
}) => {
  const navRef = React.useRef();
  const pageCount = _.toInteger(pageCountProp);
  const activePage = _.clamp(_.toInteger(activePageProp), 1, pageCount);

  // A layout effect runs before the browser's focus fixup moves focus off the disabled arrow to the body.
  React.useLayoutEffect(() => {
    const focused = document.activeElement;
    if (navRef.current?.contains(focused) && focused.disabled) {
      navRef.current.querySelector('[aria-current="page"]').focus();
    }
  }, [activePage, pageCount]);

  if (pageCount < 1) {
    return null;
  }

  const pageItems = getPageItems(activePage, pageCount, _.clamp(_.toInteger(siblingCount), 0, pageCount));

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      data-testid="pagination-wrapper"
      className={classnames('aui--pagination', className)}
    >
      {prev && (
        <Button
          variant="borderless"
          disabled={activePage === 1}
          onClick={() => onSelect(activePage - 1)}
          className="aui--pagination-item aui--pagination-sides"
          icon={<div className="previous-icon" />}
          aria-label="Previous page"
        />
      )}

      {_.map(pageItems, (item) => {
        if (_.isString(item)) {
          return (
            <div
              key={item}
              aria-hidden
              data-testid={`pagination-${item}`}
              className="aui--pagination-item aui--pagination-separator"
            >
              {separator}
            </div>
          );
        }

        const active = activePage === item;
        return (
          <Button
            key={item}
            variant={active ? 'solid' : 'borderless'}
            aria-current={active ? 'page' : undefined}
            onClick={() => onSelect(item)}
            className={classnames('aui--pagination-item', { active })}
            aria-label={`Go to page ${item}`}
          >
            {item}
          </Button>
        );
      })}

      {next && (
        <Button
          variant="borderless"
          disabled={activePage === pageCount}
          onClick={() => onSelect(activePage + 1)}
          className="aui--pagination-item aui--pagination-sides"
          icon={<div className="next-icon" />}
          aria-label="Next page"
        />
      )}
    </nav>
  );
};

Pagination.propTypes = {
  className: PropTypes.string,
  /**
   * The currently active page, between 1 and the page count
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
   * The separator shown in place of hidden pages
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
