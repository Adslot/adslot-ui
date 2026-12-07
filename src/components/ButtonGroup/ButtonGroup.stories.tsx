import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedButtonGroup from './index';
import UntypedButton from '../Button';
import UntypedPopover from '../Popover';
import UntypedSvgSymbol from '../SvgSymbol';

const ButtonGroup: PropTypesComponent<typeof UntypedButtonGroup> = UntypedButtonGroup;
const Button: PropTypesComponent<typeof UntypedButton, React.ComponentPropsWithoutRef<'button'>> = UntypedButton;
const Popover: PropTypesComponent<typeof UntypedPopover> = UntypedPopover;
const SvgSymbol: PropTypesComponent<typeof UntypedSvgSymbol> = UntypedSvgSymbol;

const meta = {
  title: 'Pending Review/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
} satisfies Meta<typeof ButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: ({ color, variant, size }) => {
    return (
      <React.Fragment>
        <ButtonGroup color={color} variant={variant} size={size}>
          <Button>Approve</Button>
          <Popover triggers="click" placement="bottom" popoverContent="I am a popover on click!">
            <Button
              className="svg-icon"
              aria-label="Toggle menu"
              icon={<SvgSymbol href="svg-symbols.svg#caret-down" />}
            />
          </Popover>
        </ButtonGroup>
      </React.Fragment>
    );
  },
  args: {
    color: 'success',
    variant: 'solid',
  },
};
