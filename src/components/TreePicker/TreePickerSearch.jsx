import React from 'react';
import PropTypes from 'prop-types';
import cx from 'classnames';
import useIsUnmounted from '../../hooks/useIsUnmounted';
import Search from '../Search';
import {
  useTreePickerGetState,
  useInternalActions,
  useTreePickerSearch,
  useTreePickerSlice,
} from './TreePickerContext';

import './TreePickerSearch.css';

const getIsInternalDisabled = (state) => state.isResolvingRoot || !!state.expandingNodeId;

const TreePickerSearch = ({ resolveNodes, className, disabled, ...rest }) => {
  const [isLoading, setIsLoading] = React.useState();

  const textRef = React.useRef('');
  const isUnmounted = useIsUnmounted();
  const search = useTreePickerSearch();
  const [text, setText] = React.useState(search);
  const { searchTo } = useInternalActions();
  const internalDisable = useTreePickerSlice(getIsInternalDisabled);
  const getTreeState = useTreePickerGetState();

  React.useLayoutEffect(() => {
    setText(search);
    if (!search) textRef.current = '';
  }, [search]);

  const isDisabled = disabled ?? internalDisable;

  return (
    <Search
      {...rest}
      value={text}
      onChange={setText}
      disabled={isDisabled}
      className={cx('aui--tree-picker-search', 'aui--tree-picker-section', className)}
      isLoading={isLoading}
      showSearchButton={false}
      onSearch={async (searchText) => {
        // set before the early return so clearing the search invalidates in-flight results
        textRef.current = searchText;
        if (!searchText) return searchTo();

        setIsLoading(true);
        try {
          const paths = getTreeState().paths;
          const currentNode = paths[paths.length - 1] || null;
          const nodes = await resolveNodes(searchText, currentNode);

          // ignore falsy nodes
          // or if search itself is unmounted
          // or when user types in quick succession
          // ignore the old search results
          if (!nodes || textRef.current !== searchText || isUnmounted()) return;

          searchTo(nodes, searchText);
        } catch (error) {
          console.error('[TreePickerSearch]', error);
        } finally {
          setIsLoading(false);
        }
      }}
      onClear={() => {
        textRef.current = '';
        searchTo();
      }}
    />
  );
};

TreePickerSearch.propTypes = {
  resolveNodes: PropTypes.func.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

export default TreePickerSearch;
