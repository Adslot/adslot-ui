import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedStatistic from './index';

const Statistic: PropTypesComponent<typeof UntypedStatistic> = UntypedStatistic;

const meta = {
  title: 'Pending Review/Statistic',
  component: Statistic,
  tags: ['autodocs'],
} satisfies Meta<typeof Statistic>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Impressions',
    value: '1 Million',
  },
};
