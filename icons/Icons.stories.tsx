import React from 'react';
import _ from 'lodash';
import type { Meta, StoryObj } from '@storybook/react-vite';

import * as Icons from './src/react';

const IconGallery = ({ search = '', size = 32, color, showBorder = false }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
    {_.map(
      _.pickBy(Icons, (Icon, name) => _.includes(_.toLower(name), _.toLower(_.trim(search)))),
      (Icon, name) => (
        <figure key={name} style={{ width: 128, margin: 0, textAlign: 'center' }}>
          <Icon size={size} color={color} style={showBorder ? { outline: '1px solid' } : undefined} />
          <figcaption style={{ fontSize: 12, wordBreak: 'break-word' }}>{name}</figcaption>
        </figure>
      )
    )}
  </div>
);

const meta = {
  title: 'Design System/Icons',
  component: IconGallery,
  argTypes: {
    size: { control: 'select', options: [16, 24, 32, 64, 128] },
    color: { control: 'color' },
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof IconGallery>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  args: {
    search: '',
    size: 32,
    showBorder: true,
  },
};
