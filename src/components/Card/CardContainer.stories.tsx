import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedCard from './index';
import { Default as DefaultContent } from './CardContent.stories';

const Card: PropTypesComponent<typeof UntypedCard> = UntypedCard;

const meta = {
  title: 'Pending Review/Card/Card.Container',
  component: Card.Container,
  tags: ['autodocs'],
} satisfies Meta<typeof Card.Container>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <Card.Content {...DefaultContent.args} />,
  },
};
