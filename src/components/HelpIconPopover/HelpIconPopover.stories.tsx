import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedHelpIconPopover from './index';

const HelpIconPopover: PropTypesComponent<typeof UntypedHelpIconPopover> = UntypedHelpIconPopover;

const meta = {
  title: 'Pending Review/HelpIconPopover',
  component: HelpIconPopover,
  tags: ['autodocs'],
} satisfies Meta<typeof HelpIconPopover>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'id',
    children: 'Default',
  },
};
