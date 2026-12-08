import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Nav, { NavItem } from '.';

describe('<NavItem />', () => {
  it('should render with default props', () => {
    const view = render(<NavItem activeKey={0} eventKey={0} />);

    expect(screen.getByTestId('nav-item-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-item-component')).toHaveAttribute('role', 'presentation');
    expect(screen.getByTestId('nav-item-component')).toHaveClass('aui--nav-item');
    expect(screen.getByTestId('nav-item-component')).toHaveClass('active');
    expect(screen.queryByTestId('nav-item-anchor')).not.toBeInTheDocument();

    view.rerender(<NavItem activeKey={1} eventKey={0} />);
    expect(screen.getByTestId('nav-item-component')).not.toHaveClass('active');
  });

  it('should render the custom className', () => {
    render(<NavItem activeKey={0} eventKey={0} className="sample-classname" />);
    expect(screen.getByTestId('nav-item-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-item-component')).toHaveClass('sample-classname');
  });

  it('should render an anchor element when given `href`', () => {
    render(<NavItem activeKey={0} eventKey={0} href="#" />);
    expect(screen.getByTestId('nav-item-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-item-anchor')).toBeInTheDocument();
    expect(screen.getByTestId('nav-item-component')).toContainElement(screen.getByTestId('nav-item-anchor'));
    expect(screen.getByTestId('nav-item-anchor')).toHaveAttribute('href', '#');
    expect(screen.getByRole('link')).toBe(screen.getByTestId('nav-item-anchor'));
  });

  it('should not expose a button role when given `href`', () => {
    render(<NavItem activeKey={0} eventKey={0} href="#" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('should trigger `setActiveKey` and `onSelect` when clicking the nav item', async () => {
    const onSelect = jest.fn();
    render(<NavItem activeKey={0} eventKey={'event-key'} onSelect={onSelect} />);
    expect(screen.getByTestId('nav-item-component')).toBeInTheDocument();
    await user.click(screen.getByTestId('nav-item-component'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith('event-key');
  });

  it('should render a keyboard-operable button when `onSelect` is given without `href`', async () => {
    const onSelect = jest.fn();
    render(<NavItem activeKey={0} eventKey={'event-key'} onSelect={onSelect} />);

    const item = screen.getByTestId('nav-item-component');
    expect(item).toHaveAttribute('role', 'button');
    expect(item).toHaveAttribute('tabindex', '0');

    await user.tab();
    expect(item).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith('event-key');

    await user.keyboard('[Space]');
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it('should not be focusable when disabled or when `href` is given', () => {
    const onSelect = jest.fn();
    const view = render(<NavItem activeKey={0} eventKey={0} disabled onSelect={onSelect} />);

    expect(screen.getByTestId('nav-item-component')).toHaveAttribute('role', 'button');
    expect(screen.getByTestId('nav-item-component')).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByTestId('nav-item-component')).not.toHaveAttribute('tabindex');

    view.rerender(<NavItem activeKey={0} eventKey={0} href="#" onSelect={onSelect} />);
    expect(screen.getByTestId('nav-item-component')).toHaveAttribute('role', 'presentation');
    expect(screen.getByTestId('nav-item-component')).not.toHaveAttribute('tabindex');
  });

  it('should expose a disabled item as a disabled button that cannot be focused or selected', async () => {
    const onSelect = jest.fn();
    render(
      <NavItem activeKey={0} eventKey={1} disabled onSelect={onSelect}>
        Invoicing
      </NavItem>
    );

    const item = screen.getByRole('button', { name: 'Invoicing' });
    expect(item).toHaveAttribute('aria-disabled', 'true');

    await user.tab();
    expect(item).not.toHaveFocus();

    await user.click(item);
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('should not expose a disabled item as a button when it is not selectable', () => {
    render(
      <NavItem activeKey={0} eventKey={1} disabled>
        Invoicing
      </NavItem>
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByTestId('nav-item-component')).toHaveAttribute('role', 'presentation');
    expect(screen.getByTestId('nav-item-component')).not.toHaveAttribute('aria-disabled');
  });

  it('should mark only the active link as the current page', () => {
    const view = render(<NavItem activeKey={0} eventKey={0} href="#reports" />);
    expect(screen.getByRole('link')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByTestId('nav-item-component')).not.toHaveAttribute('aria-current');

    view.rerender(<NavItem activeKey={1} eventKey={0} href="#reports" />);
    expect(screen.getByRole('link')).not.toHaveAttribute('aria-current');
  });

  it('should mark only the active item as current when not given `href`', () => {
    const onSelect = jest.fn();
    const view = render(<NavItem activeKey={0} eventKey={0} onSelect={onSelect} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-current', 'true');

    view.rerender(<NavItem activeKey={1} eventKey={0} onSelect={onSelect} />);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-current');
  });

  it('should not follow the link of a disabled item on click or Enter', async () => {
    window.location.hash = '';
    render(
      <NavItem activeKey={0} eventKey={1} disabled href="#invoicing">
        Invoicing
      </NavItem>
    );
    const link = screen.getByRole('link', { name: 'Invoicing' });
    expect(link).toHaveAttribute('href', '#invoicing');
    expect(link).toHaveAttribute('aria-disabled', 'true');

    await user.click(link);
    expect(window.location.hash).toBe('');

    link.focus();
    await user.keyboard('[Enter]');
    expect(window.location.hash).toBe('');
  });

  it('should not open the link of a disabled item from a modified or middle click', async () => {
    window.location.hash = '';
    const getAuxClickPrevented = jest.fn((event) => event.defaultPrevented);
    document.addEventListener('auxclick', getAuxClickPrevented);
    render(
      <NavItem activeKey={0} eventKey={1} disabled href="#invoicing">
        Invoicing
      </NavItem>
    );
    const link = screen.getByRole('link', { name: 'Invoicing' });

    await user.keyboard('{Control>}');
    await user.click(link);
    await user.keyboard('{/Control}');
    expect(window.location.hash).toBe('');

    await user.pointer({ keys: '[MouseMiddle]', target: link });
    document.removeEventListener('auxclick', getAuxClickPrevented);
    expect(getAuxClickPrevented).toHaveReturnedWith(true);
  });

  it('should leave a middle click on an enabled link to the browser', async () => {
    const getAuxClickPrevented = jest.fn((event) => event.defaultPrevented);
    document.addEventListener('auxclick', getAuxClickPrevented);
    render(
      <NavItem activeKey={0} eventKey={1} href="#reports">
        Reports
      </NavItem>
    );

    await user.pointer({ keys: '[MouseMiddle]', target: screen.getByRole('link', { name: 'Reports' }) });
    document.removeEventListener('auxclick', getAuxClickPrevented);
    expect(getAuxClickPrevented).toHaveReturnedWith(false);
  });

  it('should take the link of a disabled item out of the tab order', async () => {
    render(
      <NavItem activeKey={0} eventKey={1} disabled href="#invoicing">
        Invoicing
      </NavItem>
    );
    const link = screen.getByRole('link', { name: 'Invoicing' });
    expect(link).toHaveAttribute('tabindex', '-1');

    await user.tab();
    expect(link).not.toHaveFocus();
  });

  it('should follow the link of an enabled item from the keyboard', async () => {
    window.location.hash = '';
    const onSelect = jest.fn();
    render(
      <NavItem activeKey={0} eventKey={1} href="#reports" onSelect={onSelect}>
        Reports
      </NavItem>
    );
    const link = screen.getByRole('link', { name: 'Reports' });
    expect(link).not.toHaveAttribute('aria-disabled');
    expect(link).not.toHaveAttribute('tabindex');

    await user.tab();
    expect(link).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(window.location.hash).toBe('#reports');
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it('should render disabled nav item', async () => {
    const onSelect = jest.fn();
    const setActiveKey = jest.fn();
    const view = render(
      <NavItem activeKey={0} eventKey={0} disabled onSelect={onSelect} setActiveKey={setActiveKey} />
    );

    expect(screen.getByTestId('nav-item-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-item-component')).toHaveClass('disabled');

    await user.click(screen.getByTestId('nav-item-component'));
    expect(setActiveKey).toHaveBeenCalledTimes(0);
    expect(onSelect).toHaveBeenCalledTimes(0);

    view.rerender(<NavItem activeKey={0} eventKey={0} disabled href="#" />);
    expect(screen.getByTestId('nav-item-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-item-component')).toHaveClass('disabled');

    await user.click(screen.getByTestId('nav-item-component'));
    expect(setActiveKey).toHaveBeenCalledTimes(0);
    expect(onSelect).toHaveBeenCalledTimes(0);
  });
});

describe('<Nav />', () => {
  let props;

  beforeEach(() => {
    props = {
      barPosition: 'bottom',
      stacked: false,
    };
  });

  it('should render with default props', () => {
    render(<Nav {...props} />);

    expect(screen.getByTestId('nav-component-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component')).toHaveClass('aui--nav');
    expect(screen.getByTestId('nav-component')).toHaveClass('nav-borderless');
    expect(screen.getByTestId('nav-component')).toHaveClass('bottom-bar');
    expect(screen.getByTestId('nav-component')).not.toHaveClass('stacked');
  });

  it('should render the position of the bar as expected', () => {
    const view = render(<Nav {...props} barPosition="top" />);

    expect(screen.getByTestId('nav-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component')).not.toHaveClass('bottom-bar');
    expect(screen.getByTestId('nav-component')).toHaveClass('top-bar');

    view.rerender(<Nav {...props} barPosition="none" />);
    expect(screen.getByTestId('nav-component')).not.toHaveClass('bottom-bar');
    expect(screen.getByTestId('nav-component')).not.toHaveClass('top-bar');
    expect(screen.getByTestId('nav-component')).toHaveClass('none-bar');
  });

  it('should render the vertical stacked nav', () => {
    render(<Nav {...props} stacked />);
    expect(screen.getByTestId('nav-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component')).toHaveClass('stacked');
  });

  it('should render the custom className', () => {
    render(<Nav {...props} className="sample-classname" />);
    expect(screen.getByTestId('nav-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component')).toHaveClass('sample-classname');
  });

  it('should add dts the Nav', () => {
    render(<Nav {...props} dts="sample-dts" />);
    expect(screen.getByTestId('nav-component')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component-wrapper')).toHaveAttribute('data-test-selector', 'sample-dts');
  });

  it('should render children as expected', async () => {
    const onSelect = jest.fn();
    render(
      <Nav activeKey={0} {...props} onSelect={onSelect}>
        <NavItem key={0} eventKey={0}>
          Dashboard
        </NavItem>
        <NavItem key={1} eventKey={1}>
          Reports
        </NavItem>
        <NavItem key={2} eventKey={2} disabled>
          Invoicing
        </NavItem>
      </Nav>
    );

    expect(screen.getByTestId('nav-component-wrapper')).toBeInTheDocument();
    expect(screen.getByTestId('nav-component')).toBeInTheDocument();
    expect(screen.getAllByTestId('nav-item-component')).toHaveLength(3);

    await user.click(screen.getByText('Reports'));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it('should mark only the active item as current', () => {
    render(
      <Nav activeKey={1} onSelect={jest.fn()}>
        <NavItem key={0} eventKey={0}>
          Dashboard
        </NavItem>
        <NavItem key={1} eventKey={1}>
          Reports
        </NavItem>
        <NavItem key={2} eventKey={2} href="#invoicing">
          Invoicing
        </NavItem>
      </Nav>
    );

    expect(screen.getByRole('button', { name: 'Reports' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Dashboard' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Invoicing' })).not.toHaveAttribute('aria-current');
  });

  it('should not mark any item as active or current when no keys are given', () => {
    render(
      <Nav onSelect={jest.fn()}>
        <NavItem>Dashboard</NavItem>
        <NavItem>Reports</NavItem>
        <NavItem href="#invoicing">Invoicing</NavItem>
      </Nav>
    );

    _.forEach(screen.getAllByTestId('nav-item-component'), (item) => {
      expect(item).not.toHaveClass('active');
      expect(item).not.toHaveAttribute('aria-current');
    });
    expect(screen.getByRole('link', { name: 'Invoicing' })).not.toHaveAttribute('aria-current');
  });

  it('should not mark any item as active or current when the keys are null', () => {
    render(
      <Nav activeKey={null} onSelect={jest.fn()}>
        <NavItem eventKey={null}>Dashboard</NavItem>
        <NavItem eventKey={null} href="#invoicing">
          Invoicing
        </NavItem>
      </Nav>
    );

    _.forEach(screen.getAllByTestId('nav-item-component'), (item) => {
      expect(item).not.toHaveClass('active');
      expect(item).not.toHaveAttribute('aria-current');
    });
    expect(screen.getByRole('link', { name: 'Invoicing' })).not.toHaveAttribute('aria-current');
  });

  it('should not mark an item without a key as current when an active key is given', () => {
    render(
      <Nav activeKey={0} onSelect={jest.fn()}>
        <NavItem eventKey={0}>Dashboard</NavItem>
        <NavItem>Help</NavItem>
      </Nav>
    );

    expect(screen.getByRole('button', { name: 'Dashboard' })).toHaveClass('active');
    expect(screen.getByRole('button', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Help' })).not.toHaveClass('active');
    expect(screen.getByRole('button', { name: 'Help' })).not.toHaveAttribute('aria-current');
  });

  it('should render only valid children', () => {
    render(
      <Nav>
        {false}
        {null}
        <NavItem eventKey={1}>Reports</NavItem>
      </Nav>
    );

    expect(screen.getAllByTestId('nav-item-component')).toHaveLength(1);
  });

  it('should not throw when a NavItem is clicked without onSelect', async () => {
    render(
      <Nav>
        <NavItem eventKey={1}>Reports</NavItem>
      </Nav>
    );

    await user.click(screen.getByText('Reports'));

    expect(screen.getByText('Reports')).toBeInTheDocument();
  });
});
