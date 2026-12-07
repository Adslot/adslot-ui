import _ from 'lodash';
import React from 'react';
import { render, screen, user, within, act } from 'testing';
import TreePickerSimplePure, { removeSelected } from '.';
import TreePickerMocks from './mocks';

const { actNode, cbrNode, initialSelection, itemType, ntNode, qldNode, saNode } = TreePickerMocks;
const svgSymbol = <div className="testing-svg-symbol" />;

const props = {
  breadcrumbNodes: [saNode],
  breadcrumbOnClick: _.noop,
  emptySvgSymbol: svgSymbol,
  initialStateNode: 'Begin searching.',
  initialStateSymbol: svgSymbol,
  expandNode: _.noop,
  includeNode: _.noop,
  itemType,
  nodeRenderer: _.noop,
  removeNode: _.noop,
  onClear: _.noop,
  onChange: _.noop,
  onSearch: _.noop,
  searchOnEnter: false,
  searchPlaceholder: 'Search Geometry',
  searchValue: '',
  selectedNodes: initialSelection,
  subtree: [qldNode, saNode, actNode, ntNode],
  svgSymbolCancel: svgSymbol,
  svgSymbolSearch: svgSymbol,
  hideSearchOnRoot: false,
};

it('should render with props', () => {
  render(<TreePickerSimplePure {...props} />);
  expect(screen.getByTestId('treepicker-wrapper')).toHaveClass('treepickersimplepure-component');

  expect(screen.getAllByTestId('split-panel-wrapper')).toHaveLength(2);
  const wrapper = screen.getByTestId('treepicker-wrapper');
  const splitPanes = screen.getAllByTestId('split-panel-wrapper');

  expect(wrapper).toContainElement(splitPanes[0]);
  expect(wrapper).toContainElement(splitPanes[1]);

  expect(screen.getByTestId('treepicker-nav-wrapper')).toBeInTheDocument();

  expect(screen.getAllByTestId('flexible-spacer-wrapper')).toHaveLength(2);
  const leftSplitPane = screen.getByDts(`treepicker-splitpane-available-${_.kebabCase(itemType)}`);
  const rightSplitPane = screen.getByDts(`treepicker-splitpane-selected-${_.kebabCase(itemType)}`);
  expect(leftSplitPane).toContainElement(screen.getAllByTestId('flexible-spacer-wrapper')[0]);
  expect(rightSplitPane).toContainElement(screen.getAllByTestId('flexible-spacer-wrapper')[1]);
});

it('should render empty text as expected', () => {
  const newProps = _.assign({}, props, { subtree: [] });

  const view = render(<TreePickerSimplePure {...newProps} />);

  expect(screen.getByText('Begin searching.')).toBeInTheDocument();
  expect(screen.getByText('Begin searching.')).toHaveClass('empty-component-text');

  view.rerender(<TreePickerSimplePure {...newProps} searchValue="keyword" />);
  expect(screen.queryByText('Begin searching.')).not.toBeInTheDocument();
  expect(screen.getByText('No items to select.')).toBeInTheDocument();
  expect(screen.getByText('No items to select.')).toHaveClass('empty-component-text');
});

it('should have disabled class included when disabled set to true', () => {
  render(<TreePickerSimplePure disabled {...props} />);
  expect(screen.getByTestId('treepicker-wrapper')).toHaveClass('treepickersimplepure-component disabled');
});

it('should not render TreePickerNav when hideSearchOnRoot is true and on root level', () => {
  const hideSearchOnRootProps = _.assign({}, props, {
    hideSearchOnRoot: true,
    breadcrumbNodes: [],
  });
  render(<TreePickerSimplePure {...hideSearchOnRootProps} />);
  expect(screen.queryByTestId('treepicker-nav-wrapper')).not.toBeInTheDocument();
});

it('should render TreePickerNav when hideSearchOnRoot is true and not on root level', () => {
  const hideSearchOnRootProps = _.assign({}, props, {
    hideSearchOnRoot: true,
  });
  render(<TreePickerSimplePure {...hideSearchOnRootProps} />);
  expect(screen.getByTestId('treepicker-nav-wrapper')).toBeInTheDocument();
});

describe('keyboard', () => {
  const expandableNode = _.assign({}, saNode, { isExpandable: true });
  const keyboardProps = (override) =>
    _.assign({}, props, { expandNode: jest.fn(), onClear: jest.fn(), onChange: jest.fn() }, override, {
      searchValue: 'abc',
      subtree: [expandableNode],
    });
  const getLabelCell = () => _.head(screen.getAllByDts('label'));
  const getGrid = (pane) =>
    within(screen.getByDts(`treepicker-splitpane-${pane}-${_.kebabCase(itemType)}`)).getByTestId('grid-wrapper');

  it('should expand a node and clear the search with Enter when enabled', async () => {
    const enabledProps = keyboardProps();
    render(<TreePickerSimplePure {...enabledProps} />);

    getLabelCell().focus();
    await user.keyboard('[Enter]');
    expect(enabledProps.expandNode).toHaveBeenCalledWith(expandableNode);

    screen.getByTestId('search-icon-wrapper').focus();
    await user.keyboard('[Enter]');
    expect(enabledProps.onClear).toHaveBeenCalledWith('');
    expect(enabledProps.onChange).toHaveBeenCalledWith('');
  });

  it('should expose no tab stops and ignore Enter when disabled', async () => {
    const disabledProps = keyboardProps({ disabled: true });
    render(<TreePickerSimplePure {...disabledProps} />);

    expect(getLabelCell()).not.toHaveAttribute('tabindex');
    expect(screen.getByDts('expander')).not.toHaveAttribute('tabindex');
    expect(screen.getByTestId('search-icon-wrapper')).not.toHaveAttribute('tabindex');
    _.forEach(screen.getAllByTestId('breadcrumb-node-wrapper'), (node) => expect(node).not.toHaveAttribute('tabindex'));

    await user.tab();
    await user.keyboard('[Enter]');
    expect(disabledProps.expandNode).not.toHaveBeenCalled();
    expect(disabledProps.onClear).not.toHaveBeenCalled();
    expect(disabledProps.onChange).not.toHaveBeenCalled();
  });

  it('should still expand from the keyboard when only disableInclude is true', async () => {
    const includeProps = keyboardProps({ disableInclude: true });
    render(<TreePickerSimplePure {...includeProps} />);

    getLabelCell().focus();
    await user.keyboard('[Enter]');
    expect(includeProps.expandNode).toHaveBeenCalledWith(expandableNode);
  });

  describe('drill-down', () => {
    const expandableChild = _.assign({}, qldNode, { isExpandable: true });
    let showChildren;
    let restoreList;

    const loadingState = { isLoading: true, subtree: [] };

    const DrillDown = ({ childNodes, pendingState }) => {
      const [state, setState] = React.useState({ breadcrumbNodes: [], isLoading: false, subtree: [expandableNode] });
      const expandNode = (node) => {
        showChildren = () => setState({ breadcrumbNodes: [node], isLoading: false, subtree: childNodes });
        restoreList = () => setState(state);
        if (pendingState) setState(_.assign({}, state, pendingState));
        else showChildren();
      };

      return <TreePickerSimplePure {...props} {...state} expandNode={expandNode} />;
    };

    const getRow = (node) => screen.queryByDts(`${_.kebabCase(itemType)}-${node.id}`);
    const expandWithEnter = async () => {
      within(getRow(expandableNode)).getByDts('label').focus();
      await user.keyboard('[Enter]');
    };

    it('should move focus to the first node of the new list after expanding with Enter', async () => {
      render(<DrillDown childNodes={[expandableChild, cbrNode]} />);

      await expandWithEnter();
      expect(getRow(expandableNode)).not.toBeInTheDocument();
      expect(screen.getAllByTestId('breadcrumb-node-wrapper')).toHaveLength(2);
      expect(within(getRow(expandableChild)).getByDts('label')).toHaveFocus();
    });

    it('should focus the include button when the first new node cannot be expanded', async () => {
      render(<DrillDown childNodes={[qldNode, cbrNode]} />);

      await expandWithEnter();
      expect(screen.getByRole('button', { name: 'Include Queensland' })).toHaveFocus();
    });

    it('should keep focus on the expanding node until it leaves the list', async () => {
      render(<DrillDown childNodes={[expandableChild]} pendingState={{ breadcrumbNodes: [expandableNode] }} />);

      await expandWithEnter();
      const expandingLabelCell = within(getRow(expandableNode)).getByDts('label');
      expect(screen.getAllByTestId('breadcrumb-node-wrapper')).toHaveLength(2);
      expect(expandingLabelCell).toHaveAttribute('aria-busy', 'true');
      expect(expandingLabelCell).toHaveFocus();

      act(() => showChildren());
      expect(within(getRow(expandableChild)).getByDts('label')).toHaveFocus();
    });

    it('should move focus to the first new node once the loading list is replaced', async () => {
      render(<DrillDown childNodes={[expandableChild]} pendingState={loadingState} />);

      await expandWithEnter();
      expect(screen.getByText('Loading…')).toBeInTheDocument();

      act(() => showChildren());
      expect(within(getRow(expandableChild)).getByDts('label')).toHaveFocus();
    });

    it('should skip disabled include buttons when choosing where to move focus', async () => {
      render(<DrillDown childNodes={[_.assign({}, qldNode, { isSelectable: false }), cbrNode]} />);

      await expandWithEnter();
      expect(screen.getByRole('button', { name: 'Include Queensland' })).toBeDisabled();
      expect(within(getRow(cbrNode)).getByDts('label')).toHaveFocus();
    });

    it('should not move focus later when loading ends with the expanding node still listed', async () => {
      render(<DrillDown childNodes={[expandableChild]} pendingState={loadingState} />);

      await expandWithEnter();
      act(() => restoreList());
      expect(getRow(expandableNode)).toBeInTheDocument();
      expect(document.body).toHaveFocus();

      act(() => showChildren());
      expect(getRow(expandableChild)).toBeInTheDocument();
      expect(document.body).toHaveFocus();
    });

    it('should leave focus where the user moved it while the list was loading', async () => {
      render(
        <>
          <DrillDown childNodes={[expandableChild]} pendingState={loadingState} />
          <button>Outside</button>
        </>
      );

      await expandWithEnter();
      screen.getByRole('button', { name: 'Outside' }).focus();

      act(() => showChildren());
      expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
    });

    it('should not move focus into the list when a node is expanded with the mouse from outside it', async () => {
      render(<DrillDown childNodes={[expandableChild]} />);

      await user.click(within(getRow(expandableNode)).getByDts('expander'));
      expect(getRow(expandableChild)).toBeInTheDocument();
      expect(document.body).toHaveFocus();
    });

    it('should move focus to the available list when the new list is empty', async () => {
      render(<DrillDown childNodes={[]} />);
      expect(getGrid('available')).not.toHaveAttribute('tabindex');

      await expandWithEnter();
      expect(screen.getByText('Begin searching.')).toBeInTheDocument();
      expect(getGrid('available')).toHaveAttribute('tabindex', '-1');
      expect(getGrid('available')).toHaveFocus();
    });
  });

  describe('include and remove', () => {
    let applyChange;

    const Picker = ({ subtree, initialSelectedNodes = [], onSelectionChange = (apply) => apply() }) => {
      const [selectedNodes, setSelectedNodes] = React.useState(initialSelectedNodes);
      const changeSelection = (nextSelectedNodes) => onSelectionChange(() => setSelectedNodes(nextSelectedNodes));

      return (
        <TreePickerSimplePure
          {...props}
          subtree={subtree}
          selectedNodes={selectedNodes}
          includeNode={(node) => changeSelection(_.concat(selectedNodes, node))}
          removeNode={(node) => changeSelection(_.reject(selectedNodes, { id: node.id }))}
        />
      );
    };

    const getButton = (name) => screen.getByRole('button', { name });
    const pressWithEnter = async (name) => {
      getButton(name).focus();
      await user.keyboard('[Enter]');
    };

    it('should move focus to the next include button after including a node', async () => {
      render(<Picker subtree={[qldNode, cbrNode, saNode]} />);

      await pressWithEnter('Include Queensland');
      expect(screen.queryByRole('button', { name: 'Include Queensland' })).not.toBeInTheDocument();
      expect(getButton('Remove Queensland')).toBeInTheDocument();
      expect(getButton('Include Canberra')).toHaveFocus();
    });

    it('should move focus to the previous include button after including the last node', async () => {
      render(<Picker subtree={[qldNode, cbrNode, saNode]} />);

      await pressWithEnter('Include South Australia');
      expect(getButton('Include Canberra')).toHaveFocus();
    });

    it('should move focus to the available list after including its only node', async () => {
      render(<Picker subtree={[qldNode]} />);
      expect(getGrid('available')).not.toHaveAttribute('tabindex');

      await pressWithEnter('Include Queensland');
      expect(screen.getByText('Begin searching.')).toBeInTheDocument();
      expect(getGrid('available')).toHaveAttribute('tabindex', '-1');
      expect(getGrid('available')).toHaveFocus();
    });

    it('should move focus to the next remove button after removing a node', async () => {
      render(<Picker subtree={[qldNode, saNode, ntNode]} initialSelectedNodes={[qldNode, saNode, ntNode]} />);

      await pressWithEnter('Remove Queensland');
      expect(getButton('Include Queensland')).toBeInTheDocument();
      expect(getButton('Remove South Australia')).toHaveFocus();
    });

    it('should move focus to the previous remove button after removing the last node', async () => {
      render(<Picker subtree={[qldNode, saNode, ntNode]} initialSelectedNodes={[qldNode, saNode, ntNode]} />);

      await pressWithEnter('Remove Northern Territory');
      expect(getButton('Remove South Australia')).toHaveFocus();
    });

    it('should move focus to the selected list after removing its only node', async () => {
      render(<Picker subtree={[qldNode]} initialSelectedNodes={[qldNode]} />);
      expect(getGrid('selected')).not.toHaveAttribute('tabindex');

      await pressWithEnter('Remove Queensland');
      expect(screen.getByText('Nothing selected.')).toBeInTheDocument();
      expect(getGrid('selected')).toHaveFocus();
    });

    it('should skip disabled remove buttons when choosing the next one', async () => {
      render(<Picker subtree={[]} initialSelectedNodes={[saNode, qldNode, actNode, ntNode, cbrNode]} />);

      await pressWithEnter('Remove Queensland');
      expect(getButton('Remove Australian Capital Territory')).toBeDisabled();
      expect(getButton('Remove Northern Territory')).toHaveFocus();
    });

    it('should skip disabled include buttons when choosing the previous one', async () => {
      render(<Picker subtree={[saNode, qldNode, actNode, ntNode]} />);

      await pressWithEnter('Include Northern Territory');
      expect(getButton('Include Australian Capital Territory')).toBeDisabled();
      expect(getButton('Include Queensland')).toHaveFocus();
    });

    it('should move focus to the first focusable node when no include button is enabled', async () => {
      const expandableActNode = _.assign({}, actNode, { isExpandable: true });
      render(<Picker subtree={[qldNode, expandableActNode]} />);

      await pressWithEnter('Include Queensland');
      const actRow = screen.getByDts(`${_.kebabCase(itemType)}-${actNode.id}`);
      expect(getButton('Include Australian Capital Territory')).toBeDisabled();
      expect(within(actRow).getByDts('label')).toHaveFocus();
    });

    it('should keep focus on the include button when the node stays listed', async () => {
      const RejectingPicker = () => {
        const [, setAttempts] = React.useState(0);
        return (
          <TreePickerSimplePure
            {...props}
            subtree={[qldNode, saNode]}
            selectedNodes={[]}
            includeNode={() => setAttempts((attempts) => attempts + 1)}
          />
        );
      };
      render(<RejectingPicker />);

      await pressWithEnter('Include Queensland');
      await user.keyboard('[Enter]');
      expect(getButton('Include Queensland')).toHaveFocus();
    });

    it('should leave focus where the user moved it while the change was pending', async () => {
      render(
        <>
          <Picker
            subtree={[qldNode, saNode]}
            onSelectionChange={(apply) => {
              applyChange = apply;
            }}
          />
          <button>Outside</button>
        </>
      );

      await pressWithEnter('Include Queensland');
      getButton('Outside').focus();

      act(() => applyChange());
      expect(screen.queryByRole('button', { name: 'Include Queensland' })).not.toBeInTheDocument();
      expect(getButton('Outside')).toHaveFocus();
    });

    it('should not move focus into the list when the include button did not have focus', () => {
      render(<Picker subtree={[qldNode, saNode]} />);

      act(() => getButton('Include Queensland').click());
      expect(screen.queryByRole('button', { name: 'Include Queensland' })).not.toBeInTheDocument();
      expect(document.body).toHaveFocus();
    });
  });
});

describe('removeSelected', () => {
  it('should remove selected nodes from a subtree', () => {
    const subtree = [{ id: 1 }, { id: 2 }, { id: 3 }];
    const selectedNodes = [{ id: 1 }, { id: 3 }];

    expect(removeSelected({ subtree, selectedNodes })).toEqual([{ id: 2 }]);
  });

  it('should return an empty array when passed an empty subtree', () => {
    const subtree = [];
    const selectedNodes = [{ id: 1 }, { id: 3 }];

    expect(removeSelected({ subtree, selectedNodes })).toEqual([]);
  });

  it('should return undefined when passed an undefined subtree', () => {
    const subtree = undefined;
    const selectedNodes = [{ id: 1 }, { id: 3 }];

    expect(removeSelected({ subtree, selectedNodes })).toEqual(undefined);
  });
});
