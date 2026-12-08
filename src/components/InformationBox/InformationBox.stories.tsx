import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedInformationBox from './index';

const InformationBox: PropTypesComponent<typeof UntypedInformationBox> = UntypedInformationBox;

const meta = {
  title: 'Pending Review/InformationBox',
  component: InformationBox,
  tags: ['autodocs'],
} satisfies Meta<typeof InformationBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'This is an information',
    children: 'Content body.',
  },
};
