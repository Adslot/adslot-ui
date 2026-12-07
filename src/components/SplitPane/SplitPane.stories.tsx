import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedSplitPane from './index';

const SplitPane: PropTypesComponent<typeof UntypedSplitPane> = UntypedSplitPane;

const meta = {
  title: 'Pending Review/SplitPane',
  component: SplitPane,
  tags: ['autodocs'],
} satisfies Meta<typeof SplitPane>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
