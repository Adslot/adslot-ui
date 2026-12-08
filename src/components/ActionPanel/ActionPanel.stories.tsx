import noop from 'lodash/noop';
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import ActionPanel from './index';
import Button from '../Button';

const meta = {
  title: 'Pending Review/ActionPanel',
  component: ActionPanel,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    onClose: { control: false },
    actionButton: {
      control: { type: 'boolean' },
      mapping: {
        false: null,
        true: <Button>Save</Button>,
      },
    },
  },
} satisfies Meta<typeof ActionPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Action Panel',
    size: 'medium',
    onClose: noop,
    children: `Native mammals include the dingoes or wild dogs, numbats, quolls, and Tasmanian devils. Dingoes are the largest carnivorous mammals that populate the wilds of mainland Australia. But the smaller numbats and Tasmanian devils, which are house cat-like size can be seen only in wildlife parks. You can also spot them in the wilds of Tasmania.`,
    isModal: false,
  },
};

export const NestedModal: Story = {
  render: function Render(args) {
    const [showActionPanel1, setShowActionPanel1] = React.useState(false);
    const [showActionPanel2, setShowActionPanel2] = React.useState(false);

    return (
      <>
        <Button onClick={() => setShowActionPanel1(true)}>Action Panel as a modal</Button>
        {showActionPanel1 && (
          <ActionPanel
            {...args}
            title="Action Panel"
            size="small"
            isModal
            onClose={() => setShowActionPanel1(false)}
            visuallyHidden={showActionPanel2}
            actionButton={<Button onClick={() => setShowActionPanel1(false)}>Save</Button>}
          >
            {args.children}
            <div>
              <Button onClick={() => setShowActionPanel2(true)}>Action Panel 2 as a modal</Button>
            </div>
            {showActionPanel2 && (
              <ActionPanel
                title="Action Panel 2"
                size="medium"
                isModal
                onClose={() => setShowActionPanel2(false)}
                actionButton={
                  <Button
                    onClick={() => {
                      setShowActionPanel1(false);
                      setShowActionPanel2(false);
                    }}
                  >
                    Done
                  </Button>
                }
              >
                {args.children}
              </ActionPanel>
            )}
          </ActionPanel>
        )}
      </>
    );
  },
  args: {
    ...Default.args,
  },
};
