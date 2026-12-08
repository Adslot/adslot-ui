import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedTile from './index';

const Tile: PropTypesComponent<typeof UntypedTile> = UntypedTile;

const meta = {
  title: 'Pending Review/Tile',
  component: Tile,
  tags: ['autodocs'],
} satisfies Meta<typeof Tile>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: '',
    imgLink: 'tile/adslot-logo-2.png',
  },
};
