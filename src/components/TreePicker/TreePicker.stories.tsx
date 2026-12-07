import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';
import UntypedTreePicker from './index';

const TreePicker: PropTypesComponent<typeof UntypedTreePicker> = UntypedTreePicker;

const meta = {
  title: 'Components/TreePicker',
  component: TreePicker,
} satisfies Meta<typeof TreePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const NodeRender = ({ node }) => (
  <TreePicker.Node node={node}>
    <TreePicker.Node.Content>{node.label}</TreePicker.Node.Content>
    {node.type === 'comment' ? null : (
      <TreePicker.Node.Expand
        className="expand"
        disabled={node.type === 'test'}
        resolveNodes={async () => {
          if (node.type === 'user') {
            const res = await fetch(`https://dummyjson.com/users/${node.id}/posts?limit=5`);
            const data = await res.json();
            return data.posts.map((entry) => ({
              ...entry,
              label: entry.title,
              type: 'post',
            }));
          }
          const res = await fetch(`https://dummyjson.com/posts/${node.id}/comments?limit=5`);
          const data = await res.json();

          return data.comments.map((entry) => ({
            ...entry,
            label: entry.body,
            type: 'comment',
          }));
        }}
      />
    )}
    <TreePicker.Node.Add
      disabled={node.type !== 'comment'}
      onAdd={() => {
        // eslint-disable-next-line no-console
        console.log(`Added ${node.id}: ${node.label}`);
      }}
    />
  </TreePicker.Node>
);

export const Basic: Story = {
  args: {
    renderNode: (node) => <NodeRender node={node} />,

    children: (
      <>
        <TreePicker.Nav />
        <TreePicker.Header>Name</TreePicker.Header>
        <TreePicker.Search
          resolveNodes={async (searchText) => {
            const res = await fetch(`https://dummyjson.com/posts/search?q=${searchText}`);
            const data = await res.json();

            return data.posts.map((post) => ({
              ...post,
              label: post.title,
              type: 'post',
            }));
          }}
        />
        <TreePicker.Tree
          resolveRootNodes={async () => {
            const res = await fetch('https://dummyjson.com/users?limit=5');
            const data = await res.json();
            return data.users.map((entry) => ({
              ...entry,
              label: entry.firstName + ' ' + entry.lastName,
              type: 'user',
            }));
          }}
        />
      </>
    ),
  },
  render: (args) => (
    <div style={{ width: 500 }}>
      <TreePicker {...args} />
    </div>
  ),
};
