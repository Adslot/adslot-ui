import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedSvgSymbol from './index';

const SvgSymbol: PropTypesComponent<typeof UntypedSvgSymbol> = UntypedSvgSymbol;

const meta = {
  title: 'Pending Review/SvgSymbol',
  component: SvgSymbol,
  tags: ['autodocs'],
} satisfies Meta<typeof SvgSymbol>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: 'svg-symbols.svg#calendar',
  },
};
