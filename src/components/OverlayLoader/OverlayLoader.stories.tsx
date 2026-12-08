import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedOverlayLoader from './index';

const OverlayLoader: PropTypesComponent<typeof UntypedOverlayLoader> = UntypedOverlayLoader;

const meta = {
  title: 'Pending Review/OverlayLoader',
  component: OverlayLoader,
  tags: ['autodocs'],
} satisfies Meta<typeof OverlayLoader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    disableBackground: false,
    text: '...',
  },
};
