import _ from 'lodash';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import React from 'react';
import Button from '../../Button';
import GridCell from '../../Grid/Cell';
import GridRow from '../../Grid/Row';
import TextEllipsis from '../../TextEllipsis';
import TreePickerNodeExpander from './Expander';
import Popover from '../../Popover';
import { TreePickerPropTypesNode } from '../../../prop-types/TreePickerPropTypes';
import invariant from '../../../invariant';
import './styles.css';

const baseClass = 'treepickernode-component';

const printPathText = (node) => _(node.path).map('label').clone().reverse().join(', ');

const printAncestorText = (node) => _(node.ancestors).map('label').join(', ');

const pathPrefix = ({ type }) => (_.isEmpty(type) ? '' : `${type} in `);

const ConditionalPopoverWrapper = ({ condition, wrapper, children }) => (condition ? wrapper(children) : children);

class TreePickerNode extends React.PureComponent {
  state = {
    isLoading: false,
  };

  componentDidMount() {
    invariant(
      !(_.isUndefined(this.props.node.path) && _.isUndefined(this.props.node.ancestors)),
      `TreePickerNode needs property 'path' or property 'ancestors' for ${this.props.node.id}`
    );
  }

  setLoadingAndExpandNode = () => {
    if (this.state.isLoading) return;
    this.setState({ isLoading: true }, () => this.props.expandNode(this.props.node));
  };

  handleRemove = () => this.props.removeNode(this.props.node);

  handleInclude = () => this.props.includeNode(this.props.node);

  render() {
    const {
      disabled,
      disableExpand,
      itemType,
      node,
      expandNode,
      nodeRenderer,
      selected,
      valueFormatter,
      addNodePopoverInfoProps,
      removeNodePopoverInfoProps,
    } = this.props;
    const isChildNode = !(_.isEmpty(node.path) && _.isEmpty(node.ancestors));
    const isExpandable = expandNode && node.isExpandable;

    const pathElement = isChildNode ? (
      <span className={`${baseClass}-path`}>
        {_.isEmpty(node.path) ? printAncestorText(node) : printPathText(node)}
      </span>
    ) : null;

    const labelCellProps =
      isExpandable && !disableExpand
        ? {
            onClick: this.setLoadingAndExpandNode,
            'aria-busy': this.state.isLoading,
            'aria-disabled': this.state.isLoading,
          }
        : {};

    const classNames = classnames(baseClass, {
      'child-node': isChildNode,
      [`is-${node.accent}`]: node.accent,
    });

    return (
      <div data-testid="treepicker-node-wrapper" className={classNames}>
        <GridRow dts={`${_.kebabCase(itemType)}-${node.id}`}>
          {selected ? (
            <GridCell classSuffixes={['button']} dts="button-remove">
              <ConditionalPopoverWrapper
                condition={!_.isEmpty(removeNodePopoverInfoProps)}
                wrapper={(children) => <Popover {...removeNodePopoverInfoProps}>{children}</Popover>}
              >
                <Button
                  className="button-xs"
                  variant="inverse"
                  aria-label={`Remove ${node.label}`}
                  onClick={this.handleRemove}
                  disabled={disabled || node.isSelectable === false}
                >
                  −
                </Button>
              </ConditionalPopoverWrapper>
            </GridCell>
          ) : null}

          <GridCell stretch {...labelCellProps} dts="label">
            <ConditionalPopoverWrapper
              condition={!isExpandable && !_.isNil(node.unExpandableMessage)}
              wrapper={(children) => (
                <Popover theme="dark" placement="top" triggers="hover" popoverContent={node.unExpandableMessage}>
                  {children}
                </Popover>
              )}
            >
              <TextEllipsis
                popoverProps={{
                  strategy: 'fixed',
                  placement: 'bottom',
                  modifiers: [
                    { name: 'flip', enabled: false },
                    { name: 'preventOverflow', enabled: false },
                    { name: 'hide', enabled: false },
                  ],
                }}
              >
                <span>{nodeRenderer(node)}</span>
                {!_.isEmpty(pathElement) ? (
                  <span className={`${baseClass}-metadata`}>
                    ({pathPrefix(node)}
                    {pathElement})
                  </span>
                ) : null}
              </TextEllipsis>
            </ConditionalPopoverWrapper>
          </GridCell>

          {isExpandable ? (
            <TreePickerNodeExpander
              disabled={disableExpand}
              isLoading={this.state.isLoading}
              onClick={this.setLoadingAndExpandNode}
            />
          ) : null}

          {_.isNumber(node.value) ? <GridCell dts="value">{valueFormatter(node.value)}</GridCell> : null}
          {!selected ? (
            <GridCell classSuffixes={['button']} dts="button-add">
              <ConditionalPopoverWrapper
                condition={!_.isEmpty(addNodePopoverInfoProps)}
                wrapper={(children) => <Popover {...addNodePopoverInfoProps}>{children}</Popover>}
              >
                <Button
                  className="button-xs"
                  variant="inverse"
                  aria-label={`Include ${node.label}`}
                  onClick={this.handleInclude}
                  disabled={disabled || node.isSelectable === false || this.state.isLoading}
                >
                  +
                </Button>
              </ConditionalPopoverWrapper>
            </GridCell>
          ) : null}
        </GridRow>
      </div>
    );
  }
}

TreePickerNode.propTypes = {
  disabled: PropTypes.bool,
  disableExpand: PropTypes.bool,
  expandNode: PropTypes.func,
  includeNode: PropTypes.func,
  itemType: PropTypes.string.isRequired,
  node: TreePickerPropTypesNode.isRequired,
  nodeRenderer: PropTypes.func,
  removeNode: PropTypes.func,
  selected: PropTypes.bool,
  valueFormatter: PropTypes.func,
  addNodePopoverInfoProps: PropTypes.object,
  removeNodePopoverInfoProps: PropTypes.object,
};

TreePickerNode.defaultProps = {
  disabled: false,
  disableExpand: false,
  includeNode: (node) => {
    console.error(`AdslotUi TreePickerNode needs an includeNode handler for ${node.id}`);
  },
  removeNode: (node) => {
    console.error(`AdslotUi TreePickerNode needs a removeNode handler for ${node.id}`);
  },
  selected: false,
  valueFormatter: (value) => value,
  nodeRenderer: (node) => node.label,
};

export default TreePickerNode;
