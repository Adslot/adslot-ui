import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedAlert from './index';

const Alert: PropTypesComponent<typeof UntypedAlert> = UntypedAlert;

const meta = {
  title: 'Pending Review/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default alert message',
  },
};
