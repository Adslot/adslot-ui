import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedPopover from './index';
import Button from '../Button';

const Popover: PropTypesComponent<typeof UntypedPopover> = UntypedPopover;

const meta = {
  title: 'Pending Review/Popover',
  component: Popover,
  tags: ['autodocs'],
  args: {
    popoverContent: 'Popover content',
  },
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

export const HoverableMenu: Story = {
  args: {
    placement: 'bottom-start',
  },
  render: function Render(args) {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <Popover
        {...args}
        isMenu
        contentHoverable
        delayHide={200}
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        popoverContent={
          <div>
            <p>Hover this content to keep it open.</p>
            <input className="form-control" type="text" />
            <Button onClick={() => setIsOpen(false)}>Save</Button>
          </div>
        }
      >
        <Button variant="link">Hover me</Button>
      </Popover>
    );
  },
};

export const ExternalTriggerAndAnchor: Story = {
  args: {
    placement: 'right',
    theme: 'dark',
    popoverContent: 'Anchored to the box, triggered by the button',
  },
  render: function Render(args) {
    const triggerRef = React.useRef(null);
    const anchorRef = React.useRef(null);

    return (
      <>
        <button ref={triggerRef}>Hover me</button>
        <div ref={anchorRef} style={{ width: 100, padding: 8, border: '1px solid' }}>
          External anchor
        </div>
        <Popover
          {...args}
          triggers="hover"
          contentHoverable
          delayHide={300}
          triggerRef={triggerRef}
          anchorRef={anchorRef}
        />
      </>
    );
  },
};
