import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedPrettyDiff from './index';

const PrettyDiff: PropTypesComponent<typeof UntypedPrettyDiff> = UntypedPrettyDiff;

const meta = {
  title: 'Pending Review/PrettyDiff',
  component: PrettyDiff,
  tags: ['autodocs'],
} satisfies Meta<typeof PrettyDiff>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
