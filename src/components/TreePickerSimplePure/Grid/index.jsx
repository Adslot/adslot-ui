import _ from 'lodash';
import React from 'react';
import PropTypes from 'prop-types';
import TreePickerNode from '../Node';
import Empty from '../../Empty';
import Grid from '../../Grid';
import GridRow from '../../Grid/Row';
import Spinner from '../../Spinner';
import { TreePickerPropTypesNode } from '../../../prop-types/TreePickerPropTypes';
import './styles.css';

const FOCUSABLE_SELECTOR = 'a[href], button:not(:disabled), [tabindex="0"]';
const BUTTON_CELL_SELECTOR = '.grid-component-cell-button';

const getRowButtons = (grid) =>
  _.map(grid.querySelectorAll(BUTTON_CELL_SELECTOR), (cell) => cell.querySelector(FOCUSABLE_SELECTOR));

const getRowButtonFocus = (grid, node) => {
  const buttonIndex = _.indexOf(getRowButtons(grid), document.activeElement);
  return buttonIndex === -1 ? null : { node, buttonIndex };
};

const getFocusTarget = (grid, buttonIndex) => {
  const buttons = _.isNil(buttonIndex) ? [] : getRowButtons(grid);
  return (
    _.find(buttons, _.identity, buttonIndex) ||
    _.findLast(buttons, _.identity, buttonIndex) ||
    grid.querySelector(FOCUSABLE_SELECTOR) ||
    grid
  );
};

const TreePickerGrid = ({
  disabled = false,
  disableExpand = false,
  emptySvgSymbol,
  expandNode,
  groupFormatter = () => 'Default Group',
  hideIcon = false,
  includeNode,
  itemType,
  isLoading = false,
  nodes,
  nodeRenderer,
  removeNode,
  selected,
  valueFormatter,
  emptyText,
  displayGroupHeader = true,
  addNodePopoverInfoProps,
  removeNodePopoverInfoProps,
}) => {
  const gridRef = React.useRef(null);
  const pendingFocusRef = React.useRef(null);
  const wasLoadingRef = React.useRef(isLoading);
  const nodesByGroupLabel = _.groupBy(nodes, groupFormatter);
  const emptySvgIcon = hideIcon ? null : emptySvgSymbol;

  const expandNodeFromGrid = React.useCallback(
    (node) => {
      pendingFocusRef.current = gridRef.current.contains(document.activeElement) ? { node } : null;
      expandNode(node);
    },
    [expandNode]
  );

  const includeNodeFromGrid = React.useCallback(
    (node) => {
      pendingFocusRef.current = getRowButtonFocus(gridRef.current, node);
      includeNode(node);
    },
    [includeNode]
  );

  const removeNodeFromGrid = React.useCallback(
    (node) => {
      pendingFocusRef.current = getRowButtonFocus(gridRef.current, node);
      removeNode(node);
    },
    [removeNode]
  );

  React.useEffect(() => {
    const pendingFocus = pendingFocusRef.current;
    const hasLoadingEnded = wasLoadingRef.current && !isLoading;
    wasLoadingRef.current = isLoading;
    if (!pendingFocus || isLoading) return;

    const isPendingNodeListed = _.some(nodes, { id: pendingFocus.node.id });
    if (isPendingNodeListed && !hasLoadingEnded) return;

    pendingFocusRef.current = null;
    if (!isPendingNodeListed && document.activeElement === document.body) {
      getFocusTarget(gridRef.current, pendingFocus.buttonIndex).focus();
    }
  }, [nodes, isLoading]);

  return (
    <Grid ref={gridRef} tabIndex={_.isEmpty(nodes) ? -1 : undefined}>
      {isLoading ? (
        <div className="loading-nodes-container">
          <Spinner />
          <p>Loading…</p>
        </div>
      ) : (
        _.map(nodesByGroupLabel, (groupedNodes, label) => (
          <div
            data-testid="treepicker-grid-node-wrapper"
            className="treepickergrid-component-group"
            key={_.kebabCase(label)}
          >
            {displayGroupHeader ? (
              <div className="treepickergrid-component-group-label">
                <GridRow dts={`group-label-${_.kebabCase(label)}`}>{label}</GridRow>
              </div>
            ) : null}
            {_.map(groupedNodes, (node) => (
              <TreePickerNode
                key={node.id}
                {...{
                  disabled,
                  disableExpand,
                  expandNode: expandNode && expandNodeFromGrid,
                  includeNode: includeNode && includeNodeFromGrid,
                  itemType,
                  node,
                  nodeRenderer,
                  removeNode: removeNode && removeNodeFromGrid,
                  selected,
                  valueFormatter,
                  addNodePopoverInfoProps,
                  removeNodePopoverInfoProps,
                }}
              />
            ))}
          </div>
        ))
      )}
      {nodes && !isLoading ? <Empty collection={nodes} icon={emptySvgIcon} text={emptyText} /> : null}
    </Grid>
  );
};

TreePickerGrid.propTypes = {
  disabled: PropTypes.bool,
  disableExpand: PropTypes.bool,
  emptySvgSymbol: PropTypes.node,
  emptyText: PropTypes.node.isRequired,
  expandNode: PropTypes.func,
  groupFormatter: PropTypes.func,
  hideIcon: PropTypes.bool,
  includeNode: PropTypes.func,
  itemType: PropTypes.string.isRequired,
  isLoading: PropTypes.bool,
  nodes: PropTypes.arrayOf(TreePickerPropTypesNode),
  nodeRenderer: PropTypes.func,
  removeNode: PropTypes.func,
  selected: PropTypes.bool.isRequired,
  valueFormatter: PropTypes.func,
  displayGroupHeader: PropTypes.bool,
  addNodePopoverInfoProps: PropTypes.object,
  removeNodePopoverInfoProps: PropTypes.object,
};

export default TreePickerGrid;
