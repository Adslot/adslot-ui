import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedEmpty from './index';
import UntypedSvgSymbol from '../SvgSymbol';

const Empty: PropTypesComponent<typeof UntypedEmpty> = UntypedEmpty;
const SvgSymbol: PropTypesComponent<typeof UntypedSvgSymbol> = UntypedSvgSymbol;

const meta = {
  title: 'Pending Review/Empty',
  component: Empty,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ height: 260 }}>{Story()}</div>],
} satisfies Meta<typeof Empty>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    collection: [],
    text: 'No items selected',
    icon: <SvgSymbol classSuffixes={['gray-darker', '70']} href="/svg-symbols.svg#checklist-incomplete" isCircle />,
  },
};
