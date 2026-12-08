import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedFormGroup from './index';

const FormGroup: PropTypesComponent<typeof UntypedFormGroup> = UntypedFormGroup;

const meta = {
  title: 'Pending Review/FormGroup',
  component: FormGroup,
  tags: ['autodocs'],
} satisfies Meta<typeof FormGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Placeholder',
    helpText: 'help text',
    label: 'Label',
  },
};
