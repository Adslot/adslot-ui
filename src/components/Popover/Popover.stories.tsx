import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedPopover from './index';
import UntypedButton from '../Button';

const Popover: PropTypesComponent<typeof UntypedPopover> = UntypedPopover;
const Button: PropTypesComponent<typeof UntypedButton, React.ComponentPropsWithoutRef<'button'>> = UntypedButton;

const meta = {
  title: 'Pending Review/Popover',
  component: Popover,
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placement: 'bottom',
    theme: 'dark',
    popoverContent: 'This is a button',
    children: <Button>Toggle Popover</Button>,
  },
};
