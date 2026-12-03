import React from 'react';
import { render, screen, user } from 'testing';
import VerticalNav from '.';

const makeProps = (override) => ({
  collapsable: true,
  isCollapsed: false,
  onClick: jest.fn(),
  dts: 'test-dts',
  className: 'custom-class',
  ...override,
});
const makeMenuItemProps = (override) => ({
  isActive: false,
  dts: 'menu-item-dts',
  content: jest.fn(),
  onClick: jest.fn(),
  ...override,
});

it('should render with props', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  const menuLabel2 = () => <div>Tab 2</div>;

  render(
    <VerticalNav {...makeProps()}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1 })}>Content 1</VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2 })}>Content 1</VerticalNav.MenuItem>
    </VerticalNav>
  );

  expect(screen.getByTestId('vertical-nav-wrapper')).toBeInTheDocument();
  expect(screen.getByTestId('vertical-nav-wrapper')).toHaveClass('aui--vertical-navigation-component custom-class');
  expect(screen.getAllByTestId('vertical-nav-menu-item')).toHaveLength(3); // 1 collapse, 2 menu items
  screen
    .getAllByTestId('vertical-nav-menu-item')
    .forEach((item) => expect(item).toHaveClass('aui--vertical-navigation-component__menu-item'));

  expect(screen.getAllByTestId('vertical-nav-menu-item')).toHaveLength(3); // 1 collapse, 2 menu items
  expect(screen.getByTestId('vertical-nav-menu-item-collapse')).toBeInTheDocument();
  expect(screen.getAllByTestId('vertical-nav-menu-item')[0]).toContainElement(
    screen.getByTestId('vertical-nav-menu-item-collapse')
  );

  expect(screen.getAllByTestId('vertical-nav-menu-item')[1]).toHaveTextContent('Tab 1');
  expect(screen.getAllByTestId('vertical-nav-menu-item')[2]).toHaveTextContent('Tab 2');

  expect(screen.getByTestId('vertical-nav-menu-item-collapse-icon')).toBeInTheDocument();
  expect(screen.getByTestId('vertical-nav-menu-item-collapse')).toContainElement(
    screen.getByTestId('vertical-nav-menu-item-collapse-icon')
  );
});

it('should dispaly warnings if child element does not have `content` prop', () => {
  jest.spyOn(console, 'warn').mockReturnValue();
  render(
    <VerticalNav {...makeProps()}>
      <div>Some random element</div>
    </VerticalNav>
  );

  // only renders collapse item
  expect(screen.getByTestId('vertical-nav-menu-item')).toBeInTheDocument();
  expect(console.warn).toHaveBeenCalledTimes(2);
  expect(console.warn).toHaveBeenLastCalledWith('Navigation does not render MenuItem that have no content prop.');
});

it('should not render the collapse icon if props.collapsable is false', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  const menuLabel2 = () => <div>Tab 2</div>;

  render(
    <VerticalNav {...makeProps({ collapsable: false })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1 })}>Content 1</VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2 })}>Content 1</VerticalNav.MenuItem>
    </VerticalNav>
  );

  expect(screen.queryByTestId('vertical-nav-menu-item-collapse')).not.toBeInTheDocument();
  expect(screen.queryByTestId('vertical-nav-menu-item-collapse-icon')).not.toBeInTheDocument();
});

it('should render menu items as keyboard-operable buttons when onClick is given', async () => {
  const onMenuItemClick = jest.fn();
  const menuLabel1 = () => <div>Tab 1</div>;
  render(
    <VerticalNav {...makeProps({ collapsable: false })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1, onClick: onMenuItemClick })}>
        Content 1
      </VerticalNav.MenuItem>
    </VerticalNav>
  );

  const menuItem = screen.getByTestId('vertical-nav-menu-item');
  expect(menuItem).toHaveAttribute('role', 'button');
  expect(menuItem).toHaveAttribute('tabindex', '0');

  await user.tab();
  expect(menuItem).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(onMenuItemClick).toHaveBeenCalledTimes(1);

  await user.keyboard('[Space]');
  expect(onMenuItemClick).toHaveBeenCalledTimes(2);
});

it('should expose each clickable menu item as a button named by its content', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  const menuLabel2 = () => <div>Tab 2</div>;
  render(
    <VerticalNav {...makeProps({ collapsable: false })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1 })}>Content 1</VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2 })}>Content 2</VerticalNav.MenuItem>
    </VerticalNav>
  );

  expect(screen.getByRole('button', { name: 'Tab 1' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Tab 2' })).toBeInTheDocument();
});

it('should not make menu items focusable when onClick is not given', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  render(
    <VerticalNav {...makeProps({ collapsable: false })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1, onClick: undefined })}>
        Content 1
      </VerticalNav.MenuItem>
    </VerticalNav>
  );

  const menuItem = screen.getByTestId('vertical-nav-menu-item');
  expect(menuItem).not.toHaveAttribute('role');
  expect(menuItem).not.toHaveAttribute('tabindex');
});

it('should make the collapse item keyboard-operable when onClick is given', async () => {
  const onCollapseClick = jest.fn();
  const menuLabel1 = () => <div>Tab 1</div>;
  render(
    <VerticalNav {...makeProps({ onClick: onCollapseClick })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1 })}>Content 1</VerticalNav.MenuItem>
    </VerticalNav>
  );

  const collapseItem = screen.getAllByTestId('vertical-nav-menu-item')[0];
  expect(collapseItem).toHaveAttribute('role', 'button');
  expect(collapseItem).toHaveAttribute('tabindex', '0');

  await user.tab();
  expect(collapseItem).toHaveFocus();

  await user.keyboard('[Enter]');
  expect(onCollapseClick).toHaveBeenCalledTimes(1);

  await user.keyboard('[Space]');
  expect(onCollapseClick).toHaveBeenCalledTimes(2);
});

it('should name the collapse toggle', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  render(
    <VerticalNav {...makeProps({ onClick: jest.fn() })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1 })}>Content 1</VerticalNav.MenuItem>
    </VerticalNav>
  );
  expect(screen.getByRole('button', { name: 'Toggle menu' })).toBeInTheDocument();
});

it('should only update menu if props.isCollapsed is changed', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  const menuLabel2 = () => <div>Tab 2</div>;
  const view = render(
    <VerticalNav {...makeProps()}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1, isActive: true })}>
        Content 1
      </VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2 })}>Content 2</VerticalNav.MenuItem>
    </VerticalNav>
  );

  expect(screen.getByTestId('vertical-nav-menu')).not.toHaveClass(
    'aui--vertical-navigation-component__menu-is-collapsed'
  );

  view.rerender(
    <VerticalNav {...makeProps({ isCollapsed: true })}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1, isActive: true })}>
        Content 1
      </VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2 })}>Content 1</VerticalNav.MenuItem>
    </VerticalNav>
  );
  expect(screen.getByTestId('vertical-nav-menu')).toHaveClass('aui--vertical-navigation-component__menu-is-collapsed');
});

it('should render both menu and content if active tab changes', () => {
  const menuLabel1 = () => <div>Tab 1</div>;
  const menuLabel2 = () => <div>Tab 2</div>;
  const view = render(
    <VerticalNav {...makeProps()}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1, isActive: true })}>
        Content 1
      </VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2 })}>Content 2</VerticalNav.MenuItem>
    </VerticalNav>
  );
  expect(screen.getAllByTestId('vertical-nav-menu-item')[1]).toHaveClass(
    'aui--vertical-navigation-component__menu-item-is-active'
  );
  expect(screen.getAllByTestId('vertical-nav-menu-item')[2]).not.toHaveClass(
    'aui--vertical-navigation-component__menu-item-is-active'
  );
  expect(screen.getAllByLabelText('render-content')[0]).toHaveClass(
    'aui--vertical-navigation-component__content-item-is-active'
  );
  expect(screen.getAllByLabelText('render-content')[1]).not.toHaveClass(
    'aui--vertical-navigation-component__content-item-is-active'
  );

  view.rerender(
    <VerticalNav {...makeProps()}>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel1 })}>Content 1</VerticalNav.MenuItem>
      <VerticalNav.MenuItem {...makeMenuItemProps({ content: menuLabel2, isActive: true })}>
        Content 2
      </VerticalNav.MenuItem>
    </VerticalNav>
  );
  expect(screen.getAllByTestId('vertical-nav-menu-item')[1]).not.toHaveClass(
    'aui--vertical-navigation-component__menu-item-is-active'
  );
  expect(screen.getAllByTestId('vertical-nav-menu-item')[2]).toHaveClass(
    'aui--vertical-navigation-component__menu-item-is-active'
  );
  expect(screen.getAllByLabelText('render-content')[0]).not.toHaveClass(
    'aui--vertical-navigation-component__content-item-is-active'
  );
  expect(screen.getAllByLabelText('render-content')[1]).toHaveClass(
    'aui--vertical-navigation-component__content-item-is-active'
  );
});
