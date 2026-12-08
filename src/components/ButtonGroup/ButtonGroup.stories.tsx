import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import noop from 'lodash/noop';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedButtonGroup from './index';
import Button from '../Button';
import UntypedDropdownMenu from '../DropdownMenu';
import UntypedSvgSymbol from '../SvgSymbol';

const ButtonGroup: PropTypesComponent<typeof UntypedButtonGroup> = UntypedButtonGroup;
const DropdownMenu: PropTypesComponent<typeof UntypedDropdownMenu> = UntypedDropdownMenu;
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
          <DropdownMenu>
            <DropdownMenu.Trigger aria-label="Toggle menu" icon={<SvgSymbol href="svg-symbols.svg#caret-down" />} />
            <DropdownMenu.Content placement="bottom">
              <DropdownMenu.Item onClick={noop}>Option One</DropdownMenu.Item>
              <DropdownMenu.Item>Option Two</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        </ButtonGroup>
      </React.Fragment>
    );
  },
  args: {
    color: 'success',
    variant: 'solid',
  },
};
