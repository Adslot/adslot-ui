import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedFlexibleSpacer from './index';

const FlexibleSpacer: PropTypesComponent<typeof UntypedFlexibleSpacer> = UntypedFlexibleSpacer;

const meta = {
  title: 'Pending Review/FlexibleSpacer',
  component: FlexibleSpacer,
  tags: ['autodocs'],
} satisfies Meta<typeof FlexibleSpacer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
