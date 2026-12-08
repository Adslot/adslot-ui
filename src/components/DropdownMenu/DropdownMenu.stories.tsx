import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import noop from 'lodash/noop';
import times from 'lodash/times';

import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedDropdownMenu from './index';
import UntypedAvatar from '../Avatar';
import Button from '../Button';
import UntypedPopover from '../Popover';
import UntypedCheckbox from '../Checkbox';

const DropdownMenu: PropTypesComponent<typeof UntypedDropdownMenu> & {
  Label: PropTypesComponent<typeof UntypedDropdownMenu.Label, React.ComponentPropsWithoutRef<'div'>>;
  ItemContainer: PropTypesComponent<typeof UntypedDropdownMenu.ItemContainer, React.ComponentPropsWithoutRef<'div'>>;
} = UntypedDropdownMenu;
const Avatar: PropTypesComponent<typeof UntypedAvatar> = UntypedAvatar;
const Popover: PropTypesComponent<typeof UntypedPopover> = UntypedPopover;
const Checkbox: PropTypesComponent<typeof UntypedCheckbox> = UntypedCheckbox;

const meta = {
  title: 'Pending Review/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
} satisfies Meta<typeof DropdownMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

const commentIcon = (
  <svg width="16" height="16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
    <path
      fill="none"
      stroke="currentColor"
      d="M8.1 2c-3.9-.1-7 2.3-7.1 5.3 0 1 .3 2 1 2.9 1.1 1.4-.1 3.8-.1 3.8l3.5-1.5c.8.2 1.6.4 2.5.4 3.9.1 7-2.3 7.1-5.3.1-3-3-5.5-6.9-5.6"
    />
  </svg>
);

const moreIcon = (
  <svg width="16" height="16" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
    <circle fill="currentColor" cx="13.7" cy="8" r="1.8" />
    <circle fill="currentColor" cx="8" cy="8" r="1.8" />
    <circle fill="currentColor" cx="2.3" cy="8" r="1.8" />
  </svg>
);

const UserMenuItem = ({ givenName, surname }: { givenName: string; surname: string }) => (
  <DropdownMenu.ItemContainer style={{ gap: 12 }}>
    <Avatar givenName={givenName} surname={surname} color="cyan" /> {givenName} {surname}
    <div style={{ display: 'flex' }}>
      <Popover popoverContent="Message" theme="dark" placement="top">
        <Button round variant="borderless" icon={commentIcon} aria-label={`Message ${givenName}`} />
      </Popover>
      <DropdownMenu>
        <DropdownMenu.Trigger round variant="borderless" icon={moreIcon} aria-label={`Manage ${givenName}`} />
        <DropdownMenu.Content placement="right-start">
          <DropdownMenu.Item onClick={noop}>Make admin</DropdownMenu.Item>
          <DropdownMenu.Item onClick={noop}>Remove</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  </DropdownMenu.ItemContainer>
);

export const Default: Story = {
  render: function Render(args) {
    const [choice, setChoice] = React.useState('');

    return (
      <>
        <DropdownMenu {...args}>
          <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Group>
              <DropdownMenu.Item onClick={() => setChoice('Item 1')}>Item 1</DropdownMenu.Item>
              <DropdownMenu.Item onClick={() => setChoice('Item 2')}>Item 2</DropdownMenu.Item>
              <DropdownMenu.Item disabled>Item 3</DropdownMenu.Item>
            </DropdownMenu.Group>
            <DropdownMenu submenu>
              <DropdownMenu.Trigger>Sub Menu A</DropdownMenu.Trigger>
              <DropdownMenu.Content>
                <DropdownMenu.Item onClick={() => setChoice('Sub Item A1')}>Sub Item A1</DropdownMenu.Item>
                <DropdownMenu submenu>
                  <DropdownMenu.Trigger>Sub Menu B</DropdownMenu.Trigger>
                  <DropdownMenu.Content>
                    <DropdownMenu.Item onClick={() => setChoice('Sub Item B1')}>Sub Item B1</DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu>
              </DropdownMenu.Content>
            </DropdownMenu>
          </DropdownMenu.Content>
        </DropdownMenu>
        <p>You chose: {choice}</p>
      </>
    );
  },
};

export const UserList: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenu.Trigger variant="borderless">Manage Users</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group title="Admins">
          <UserMenuItem givenName="John" surname="Smith" />
          <UserMenuItem givenName="Jane" surname="Doe" />
        </DropdownMenu.Group>
        <DropdownMenu.Group title="Users">
          <UserMenuItem givenName="Alex" surname="Brown" />
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const CheckboxAndRadioGroups: Story = {
  render: function Render(args) {
    const [radio, setRadio] = React.useState('block');
    const [checkbox, setCheckbox] = React.useState<string[]>([]);
    const [closeOnItemClick, setCloseOnItemClick] = React.useState(false);

    return (
      <>
        <Checkbox
          label="Close after selection"
          checked={closeOnItemClick}
          onChange={(nextChecked: boolean) => setCloseOnItemClick(nextChecked)}
        />
        <p>
          Radio: {radio}
          <br />
          Checkbox: {checkbox.join(', ')}
        </p>
        <DropdownMenu {...args} closeOnItemClick={closeOnItemClick}>
          {({ closeMenu }) => (
            <>
              <DropdownMenu.Trigger variant="solid" color="primary">
                Menu
              </DropdownMenu.Trigger>
              <DropdownMenu.Content>
                <DropdownMenu.Label id="elements-label">Elements</DropdownMenu.Label>
                <DropdownMenu.CheckboxGroup
                  aria-labelledby="elements-label"
                  value={checkbox}
                  onChange={setCheckbox}
                  name="elements"
                >
                  <DropdownMenu.Checkbox value="div" label="div" />
                  <DropdownMenu.Checkbox value="span" label="span" />
                  <DropdownMenu.Checkbox value="section" label="section" />
                </DropdownMenu.CheckboxGroup>
                <DropdownMenu.Label id="display-label">Display</DropdownMenu.Label>
                <DropdownMenu.RadioGroup
                  aria-labelledby="display-label"
                  name="display"
                  value={radio}
                  onChange={setRadio}
                >
                  <DropdownMenu.Radio value="block" label="block" />
                  <DropdownMenu.Radio value="flex" label="flex" />
                </DropdownMenu.RadioGroup>
                <DropdownMenu.Divider />
                <DropdownMenu.ItemContainer>
                  <Button variant="borderless" onClick={closeMenu}>
                    Cancel
                  </Button>
                  <Button color="primary" onClick={closeMenu}>
                    Done
                  </Button>
                </DropdownMenu.ItemContainer>
              </DropdownMenu.Content>
            </>
          )}
        </DropdownMenu>
      </>
    );
  },
};

export const CollapsibleGroups: Story = {
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group title="Group 1" collapsible>
          {times(6, (index) => (
            <DropdownMenu.Item key={index}>Item {index + 1}</DropdownMenu.Item>
          ))}
        </DropdownMenu.Group>
        <DropdownMenu.Group title="Group 2" collapsible>
          {times(18, (index) => (
            <DropdownMenu.Item key={index}>Item {index + 1}</DropdownMenu.Item>
          ))}
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};
