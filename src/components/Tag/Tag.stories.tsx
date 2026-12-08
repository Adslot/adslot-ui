import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedTag from './index';

const Tag: PropTypesComponent<typeof UntypedTag> = UntypedTag;

const meta = {
  title: 'Pending Review/Tag',
  component: Tag,
  tags: ['autodocs'],
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default',
  },
};

export const Inverse: Story = {
  args: {
    children: 'Inverse',
    inverse: true,
  },
};
