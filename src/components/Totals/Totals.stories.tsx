import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedTotals from './index';

const Totals: PropTypesComponent<typeof UntypedTotals> = UntypedTotals;

const meta = {
  title: 'Pending Review/Totals',
  component: Totals,
  tags: ['autodocs'],
} satisfies Meta<typeof Totals>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    toSum: [
      { value: 10, isHidden: true },
      { label: 'Movies Category - Medium Rectangle', value: 1000 },
      { label: 'Selected', value: 36.8 },
    ],
  },
};
