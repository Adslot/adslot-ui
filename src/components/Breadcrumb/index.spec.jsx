import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Breadcrumb from '.';

let nodes;
beforeEach(() => {
  nodes = [
    { id: 'a', label: 'Canada' },
    { id: 'b', label: 'British Columbia' },
    { id: 'c', label: 'Victoria' },
  ];
});

it('should render empty with the component className when no nodes', () => {
  render(<Breadcrumb onClick={jest.fn()} />);

  expect(screen.getByTestId('breadcrumb-wrapper')).toHaveClass('aui--breadcrumb');
  expect(screen.getByTestId('breadcrumb-wrapper')).not.toHaveClass('aui--breadcrumb--disabled');
  expect(screen.queryByTestId('breadcrumb-node-wrapper')).not.toBeInTheDocument();
});

it('should render nodes', () => {
  render(<Breadcrumb onClick={jest.fn()} nodes={nodes} divider="/" />);

  expect(screen.getByTestId('breadcrumb-wrapper')).toHaveClass('aui--breadcrumb');
  expect(screen.getByTestId('breadcrumb-wrapper')).not.toHaveClass('aui--breadcrumb--disabled');
  expect(screen.queryAllByTestId('breadcrumb-node-wrapper')).toHaveLength(4);
  expect(screen.queryAllByTestId('breadcrumb-node-wrapper')[0]).toHaveTextContent('All');

  expect(screen.queryAllByTestId('breadcrumb-node-divider')).toHaveLength(nodes.length);
  screen
    .queryAllByTestId('breadcrumb-node-divider')
    .forEach((node) => expect(node).toHaveTextContent('/', { normalizeSpaces: false }));

  const nodeLinks = screen.queryAllByTestId('breadcrumb-node-wrapper');
  expect(nodeLinks).toHaveLength(4);
  expect(nodeLinks[0]).toHaveClass('aui--breadcrumb-node-link');
  expect(nodeLinks[1]).toHaveClass('aui--breadcrumb-node-link');
  expect(nodeLinks[2]).toHaveClass('aui--breadcrumb-node-link');
  expect(nodeLinks[3]).not.toHaveClass('aui--breadcrumb-node-link');
});

it('should call props.onClick when clicking a node with onClick handler', async () => {
  const onClick = jest.fn();
  render(<Breadcrumb onClick={onClick} nodes={nodes} />);

  await user.click(screen.queryAllByTestId('breadcrumb-node-wrapper')[0]);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should keep focus on a node that becomes the current node when it is activated', async () => {
  const BreadcrumbWithPath = () => {
    const [path, setPath] = React.useState(nodes);
    return <Breadcrumb nodes={path} onClick={(id) => setPath(_.take(path, _.findIndex(path, { id }) + 1))} />;
  };
  render(<BreadcrumbWithPath />);

  const activated = screen.getByRole('button', { name: 'British Columbia' });
  activated.focus();
  await user.keyboard('[Enter]');

  expect(screen.queryByText('Victoria')).not.toBeInTheDocument();
  expect(activated).toHaveAttribute('aria-current', 'page');
  expect(activated).toHaveAttribute('tabindex', '-1');
  expect(activated).toHaveFocus();

  await user.tab({ shift: true });
  expect(screen.getByRole('button', { name: 'Canada' })).toHaveFocus();
});

it('should not move focus when the nodes change while another node has focus', () => {
  const { rerender } = render(<Breadcrumb onClick={jest.fn()} nodes={nodes} />);
  const focused = screen.getByRole('button', { name: 'Canada' });
  focused.focus();

  rerender(<Breadcrumb onClick={jest.fn()} nodes={_.take(nodes, 2)} />);

  expect(screen.getByText('British Columbia')).toHaveAttribute('aria-current', 'page');
  expect(focused).toHaveFocus();
});

describe('disabled', () => {
  it('should have disabled class', () => {
    render(<Breadcrumb onClick={jest.fn()} nodes={nodes} disabled />);
    expect(screen.getByTestId('breadcrumb-wrapper')).toHaveClass('aui--breadcrumb--disabled');
  });

  it('should not trigger onclick', async () => {
    const onClick = jest.fn();
    render(<Breadcrumb onClick={onClick} nodes={nodes} disabled />);
    await user.click(screen.queryAllByTestId('breadcrumb-node-wrapper')[0]);
    expect(onClick).toHaveBeenCalledTimes(0);
  });

  it('should render link nodes as disabled buttons outside the tab order that ignore Enter', async () => {
    const onClick = jest.fn();
    render(<Breadcrumb onClick={onClick} nodes={nodes} disabled />);

    const linkNodes = screen.getAllByRole('button');
    expect(_.map(linkNodes, 'textContent')).toEqual(['All', 'Canada', 'British Columbia']);
    _.forEach(linkNodes, (node) => {
      expect(node).toHaveAttribute('aria-disabled', 'true');
      expect(node).not.toHaveAttribute('tabindex');
    });
    expect(screen.getByText('Victoria')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByText('Victoria')).not.toHaveAttribute('aria-disabled');
    expect(screen.getByText('Victoria')).not.toHaveAttribute('tabindex');

    await user.tab();
    expect(document.body).toHaveFocus();
    await user.keyboard('[Enter]');
    expect(onClick).toHaveBeenCalledTimes(0);
  });

  it('should keep link nodes keyboard-operable when enabled', async () => {
    const onClick = jest.fn();
    render(<Breadcrumb onClick={onClick} nodes={nodes} />);

    await user.tab();
    await user.keyboard('[Enter]');
    expect(onClick).toHaveBeenCalledWith('all');
  });
});
