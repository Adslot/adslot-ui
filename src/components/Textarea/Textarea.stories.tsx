import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedTextarea from './index';

const Textarea: PropTypesComponent<typeof UntypedTextarea> = UntypedTextarea;

const meta = {
  title: 'Pending Review/Textarea',
  component: Textarea,
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    maxLength: 250,
    value: 'text',
  },
};
