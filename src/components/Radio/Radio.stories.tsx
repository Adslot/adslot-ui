import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedRadio from './index';

const Radio: PropTypesComponent<typeof UntypedRadio> = UntypedRadio;

const meta = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
} satisfies Meta<typeof Radio>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'Radio button name',
    label: 'Radio button label',
    dts: 'radio-button-data-test-selector',
    value: 'Radio button value',
    checked: true,
  },
};
