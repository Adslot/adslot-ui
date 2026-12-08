import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedAvatar from './index';

const Avatar: PropTypesComponent<typeof UntypedAvatar> = UntypedAvatar;

const meta = {
  title: 'Pending Review/Avatar',
  component: Avatar,
  tags: ['autodocs'],
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    color: 'blue',
    givenName: 'Adslot',
    surname: 'UI',
  },
};
