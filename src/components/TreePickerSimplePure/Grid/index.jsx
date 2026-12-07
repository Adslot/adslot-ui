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
  const expandedNodeRef = React.useRef(null);
  const wasLoadingRef = React.useRef(isLoading);
  const nodesByGroupLabel = _.groupBy(nodes, groupFormatter);
  const emptySvgIcon = hideIcon ? null : emptySvgSymbol;

  const expandNodeFromGrid = React.useCallback(
    (node) => {
      expandedNodeRef.current = gridRef.current.contains(document.activeElement) ? node : null;
      expandNode(node);
    },
    [expandNode]
  );

  React.useEffect(() => {
    const expandedNode = expandedNodeRef.current;
    const hasLoadingEnded = wasLoadingRef.current && !isLoading;
    wasLoadingRef.current = isLoading;
    if (!expandedNode || isLoading) return;

    const isExpandedNodeListed = _.some(nodes, { id: expandedNode.id });
    if (isExpandedNodeListed && !hasLoadingEnded) return;

    expandedNodeRef.current = null;
    if (!isExpandedNodeListed && document.activeElement === document.body) {
      gridRef.current.querySelector(FOCUSABLE_SELECTOR)?.focus();
    }
  }, [nodes, isLoading]);

  return (
    <Grid ref={gridRef}>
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
                  includeNode,
                  itemType,
                  node,
                  nodeRenderer,
                  removeNode,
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
