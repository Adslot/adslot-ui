import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedPanel from './index';
import Button from '../Button';
import UntypedRadio from '../Radio';

const Panel: PropTypesComponent<typeof UntypedPanel> = UntypedPanel;
const Radio: PropTypesComponent<typeof UntypedRadio> = UntypedRadio;

const meta = {
  title: 'Pending Review/Panel',
  component: Panel,
  tags: ['autodocs'],
} satisfies Meta<typeof Panel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Read more about integration',
    id: 'my-panel',
    children: (
      <>
        <p>
          Lorem ipsum amet dolore voluptate veniam nulla dolore nulla adipisicing irure adipisicing qui fugiat veniam.
          Ullamco reprehenderit cillum irure esse ad eu dolor laboris.
        </p>
        <p>Consequat commodo consequat eiusmod sit mollit elit ex nostrud consectetur.</p>
      </>
    ),
  },
};

export const WithHeaderActions: Story = {
  args: {
    title: 'By category',
    id: 'by-category',
    children: <p>Consequat commodo consequat eiusmod sit mollit elit ex nostrud consectetur.</p>,
  },
  render: function Render(args) {
    const [isCollapsed, setIsCollapsed] = React.useState(false);
    const [cleared, setCleared] = React.useState(false);
    return (
      <Panel
        {...args}
        isCollapsed={isCollapsed}
        onClick={() => setIsCollapsed(!isCollapsed)}
        headerActions={
          cleared ? null : (
            <Button variant="link" onClick={() => setCleared(true)}>
              Clear
            </Button>
          )
        }
      />
    );
  },
};

export const ToggleOnChevron: Story = {
  args: {
    title: 'Product A',
    id: 'product-a',
    children: <p>Consequat commodo consequat eiusmod sit mollit elit ex nostrud consectetur.</p>,
  },
  render: function Render(args) {
    const [isCollapsed, setIsCollapsed] = React.useState(true);
    const [checked, setChecked] = React.useState(false);
    return (
      <Panel
        {...args}
        title={
          <Radio name="product" label={args.title} value="a" checked={checked} onChange={() => setChecked(true)} />
        }
        toggleOn="chevron"
        toggleLabel={`${args.title} details`}
        isCollapsed={isCollapsed}
        onClick={() => setIsCollapsed(!isCollapsed)}
      />
    );
  },
};
