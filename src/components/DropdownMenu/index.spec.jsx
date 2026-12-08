import React from 'react';
import { render, screen, user, within, fireEvent, createEvent } from 'testing';
import DropdownMenu from '.';
import Checkbox from '../Checkbox';

const BasicMenu = ({ itemClick, ...props }) => (
  <DropdownMenu {...props}>
    <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item onClick={itemClick}>Item 1</DropdownMenu.Item>
      <DropdownMenu.Item disabled>Item 2</DropdownMenu.Item>
      <DropdownMenu.Item>Item 3</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu>
);

const NestedMenu = (props) => (
  <DropdownMenu {...props}>
    <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item onClick={jest.fn()}>Item 1</DropdownMenu.Item>
      <DropdownMenu submenu>
        <DropdownMenu.Trigger>Sub Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={jest.fn()}>Sub Item 1</DropdownMenu.Item>
          <DropdownMenu.Item>Sub Item 2</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </DropdownMenu.Content>
  </DropdownMenu>
);

const getTrigger = (name = 'Menu') => screen.getByRole('button', { name });

describe('<DropdownMenu />', () => {
  it('should link the trigger and the menu with the given ids', async () => {
    render(<BasicMenu triggerId="trigger" contentId="menu" />);

    expect(getTrigger()).toHaveAttribute('id', 'trigger');
    expect(getTrigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(getTrigger()).not.toHaveAttribute('aria-expanded');
    expect(getTrigger()).not.toHaveAttribute('aria-controls');

    await user.click(getTrigger());

    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
    expect(getTrigger()).toHaveAttribute('aria-controls', 'menu');
    expect(screen.getByRole('menu')).toHaveAttribute('id', 'menu');
    expect(screen.getByRole('menu')).toHaveAccessibleName('Menu');
  });

  it('should generate the ids when none are given', async () => {
    render(
      <>
        <BasicMenu />
        <DropdownMenu>
          <DropdownMenu.Trigger>Other</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>Other item</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      </>
    );

    expect(getTrigger().id).not.toBe(getTrigger('Other').id);

    await user.click(getTrigger());
    expect(screen.getByRole('menu')).toHaveAccessibleName('Menu');
    expect(getTrigger()).toHaveAttribute('aria-controls', screen.getByRole('menu').id);
  });

  it('should focus the first item when opened', async () => {
    render(<BasicMenu />);

    await user.click(getTrigger());

    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();
    expect(screen.getByRole('menu')).toHaveAttribute('tabindex', '-1');
  });

  it('should call onClick and close the menu when an item is clicked', async () => {
    const itemClick = jest.fn();
    const onOpen = jest.fn();
    const onClose = jest.fn();
    render(<BasicMenu itemClick={itemClick} onOpen={onOpen} onClose={onClose} />);

    await user.click(getTrigger());
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ type: 'click' }));

    await user.click(screen.getByRole('menuitem', { name: 'Item 3' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();

    await user.click(screen.getByRole('menuitem', { name: 'Item 1' }));
    expect(itemClick).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(getTrigger()).toHaveFocus();
  });

  it('should render disabled items as disabled', async () => {
    render(<BasicMenu />);

    await user.click(getTrigger());

    expect(screen.getByRole('menuitem', { name: 'Item 2' })).toBeDisabled();
    expect(screen.getByRole('menuitem', { name: 'Item 2' })).toHaveClass('aui--dropdown-item is-disabled');
    expect(screen.getByRole('menuitem', { name: 'Item 2' })).toHaveAttribute('type', 'button');
  });

  it('should move focus between enabled items with the arrow keys', async () => {
    render(<BasicMenu />);

    await user.tab();
    await user.keyboard('[Enter]');
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();

    await user.keyboard('[ArrowDown]');
    expect(screen.getByRole('menuitem', { name: 'Item 3' })).toHaveFocus();

    await user.keyboard('[ArrowDown]');
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();

    await user.keyboard('[ArrowUp]');
    expect(screen.getByRole('menuitem', { name: 'Item 3' })).toHaveFocus();
  });

  it('should focus the first or last item when an arrow key is pressed on the menu itself', async () => {
    render(<BasicMenu />);

    await user.click(getTrigger());
    screen.getByRole('menu').focus();
    await user.keyboard('[ArrowUp]');
    expect(screen.getByRole('menuitem', { name: 'Item 3' })).toHaveFocus();

    screen.getByRole('menu').focus();
    await user.keyboard('[ArrowDown]');
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();
  });

  it('should close with Escape and focus the trigger', async () => {
    const onClose = jest.fn();
    render(<BasicMenu onClose={onClose} />);

    await user.tab();
    await user.keyboard('[Enter]');
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('[Escape]');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(getTrigger()).not.toHaveAttribute('aria-expanded');
    expect(getTrigger()).toHaveFocus();
    expect(onClose).toHaveBeenCalledWith(expect.objectContaining({ type: 'keydown', key: 'Escape' }));
  });

  it('should focus the trigger on Escape when the menu started open', async () => {
    render(<BasicMenu defaultOpen />);

    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();
    await user.keyboard('[Escape]');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(getTrigger()).toHaveFocus();
  });

  it('should keep Tab inside the menu', async () => {
    render(<BasicMenu />);

    await user.click(getTrigger());
    await user.tab();
    expect(screen.getByRole('menuitem', { name: 'Item 3' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();
  });

  it('should close when the trigger is clicked again', async () => {
    render(<BasicMenu />);

    await user.click(getTrigger());
    await user.click(getTrigger());
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should close on a click outside without blocking focus on the clicked element', async () => {
    render(
      <>
        <BasicMenu />
        <input aria-label="outside" />
      </>
    );

    await user.click(getTrigger());
    const mouseDown = createEvent.mouseDown(screen.getByLabelText('outside'));
    fireEvent(screen.getByLabelText('outside'), mouseDown);
    expect(mouseDown.defaultPrevented).toBe(false);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    await user.click(getTrigger());
    await user.click(screen.getByLabelText('outside'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByLabelText('outside')).toHaveFocus();
  });

  it('should support a render function as content', async () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>{() => <DropdownMenu.Item>Item 1</DropdownMenu.Item>}</DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    expect(within(screen.getByRole('menu')).getByRole('menuitem', { name: 'Item 1' })).toBeInTheDocument();
  });

  it('should pass the context to a render function child', async () => {
    render(
      <DropdownMenu>
        {({ closeMenu }) => (
          <>
            <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item>Item 1</DropdownMenu.Item>
              <DropdownMenu.ItemContainer>
                <button onClick={closeMenu}>Close</button>
              </DropdownMenu.ItemContainer>
            </DropdownMenu.Content>
          </>
        )}
      </DropdownMenu>
    );

    await user.click(getTrigger());
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(getTrigger()).toHaveFocus();
  });

  it('should open from defaultOpen and follow its changes', () => {
    const { rerender } = render(<BasicMenu defaultOpen />);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    rerender(<BasicMenu defaultOpen={false} />);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should not open when the trigger is disabled', async () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger disabled>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    expect(getTrigger()).toBeDisabled();
    await user.click(getTrigger());
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should leave arrow keys on the trigger alone and call its onKeyDown', async () => {
    const onKeyDown = jest.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger onKeyDown={onKeyDown}>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Item 1</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    const arrowUp = createEvent.keyDown(getTrigger(), { key: 'ArrowUp' });
    fireEvent(getTrigger(), arrowUp);
    expect(arrowUp.defaultPrevented).toBe(false);
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should not close when closeOnItemClick is false', async () => {
    render(
      <DropdownMenu closeOnItemClick={false}>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={jest.fn()}>Item 1</DropdownMenu.Item>
          <DropdownMenu.RadioGroup name="radios" value="" onChange={jest.fn()}>
            <DropdownMenu.Radio value="radio" label="radio" />
          </DropdownMenu.RadioGroup>
          <DropdownMenu.CheckboxGroup name="checkboxes" value={[]} onChange={jest.fn()}>
            <DropdownMenu.Checkbox value="checkbox" label="checkbox" />
          </DropdownMenu.CheckboxGroup>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    await user.click(screen.getByRole('menuitem', { name: 'Item 1' }));
    await user.click(screen.getByText('radio'));
    await user.click(screen.getByText('checkbox'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('should close after a radio or checkbox change by default', async () => {
    const onRadioChange = jest.fn();
    const onCheckboxChange = jest.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.RadioGroup name="radios" value="" onChange={onRadioChange}>
            <DropdownMenu.Radio value="radio" label="radio" />
          </DropdownMenu.RadioGroup>
          <DropdownMenu.CheckboxGroup name="checkboxes" value={[]} onChange={onCheckboxChange}>
            <DropdownMenu.Checkbox value="checkbox" label="checkbox" />
          </DropdownMenu.CheckboxGroup>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    await user.click(screen.getByText('radio'));
    expect(onRadioChange).toHaveBeenCalledWith('radio');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    await user.click(getTrigger());
    await user.click(screen.getByText('checkbox'));
    expect(onCheckboxChange).toHaveBeenCalledWith(['checkbox'], 'checkboxes', 'checkbox');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should close after a standalone checkbox change by default', async () => {
    const onChange = jest.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Checkbox onChange={onChange} name="single" value="single" label="single" />
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    await user.click(screen.getByText('single'));
    expect(onChange).toHaveBeenCalledWith(true, 'single', 'single');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should close after a change in a checkbox group without onChange', async () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.CheckboxGroup name="checkboxes" value={[]}>
            <DropdownMenu.Checkbox value="checkbox" label="checkbox" />
          </DropdownMenu.CheckboxGroup>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    await user.click(screen.getByText('checkbox'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should toggle checkbox and radio items with Space without closing, and close with Enter', async () => {
    const onRadioChange = jest.fn();
    const onCheckboxChange = jest.fn();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.CheckboxGroup name="checkboxes" value={[]} onChange={onCheckboxChange}>
            <DropdownMenu.Checkbox value="checkbox" label="checkbox" />
          </DropdownMenu.CheckboxGroup>
          <DropdownMenu.RadioGroup name="radios" value="" onChange={onRadioChange}>
            <DropdownMenu.Radio value="radio" label="radio" />
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    expect(screen.getByRole('menuitemcheckbox')).toHaveFocus();
    await user.keyboard('[Space]');
    expect(onCheckboxChange).toHaveBeenCalledWith(['checkbox'], 'checkboxes', 'checkbox');
    expect(screen.getByRole('menu')).toBeInTheDocument();

    await user.keyboard('[ArrowDown][Space]');
    expect(onRadioChange).toHaveBeenCalledWith('radio');
    expect(screen.getByRole('menuitemradio')).toHaveFocus();

    await user.click(screen.getByText('checkbox'));
    expect(onCheckboxChange).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(getTrigger()).toHaveFocus();

    await user.keyboard('[Enter]');
    expect(screen.getByRole('menuitemcheckbox')).toHaveFocus();
    await user.keyboard('[Enter]');
    expect(onCheckboxChange).toHaveBeenCalledTimes(3);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    await user.keyboard('[Enter][ArrowDown][Enter]');
    expect(onRadioChange).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('should render menu radios and checkboxes that the arrow keys move between', async () => {
    const onChange = jest.fn();
    render(
      <DropdownMenu closeOnItemClick={false}>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.CheckboxGroup name="checkboxes" value={[]} onChange={onChange}>
            <DropdownMenu.CheckboxAll values={['check-1', 'check-2']} label="All" />
            <DropdownMenu.Checkbox value="check-1" label="check-1" />
            <DropdownMenu.Checkbox value="check-2" label="check-2" />
          </DropdownMenu.CheckboxGroup>
          <DropdownMenu.RadioGroup name="radios" value="" onChange={onChange} aria-label="Radios">
            <DropdownMenu.Radio value="radio-1" label="radio-1" />
            <DropdownMenu.Radio value="radio-2" label="radio-2" />
          </DropdownMenu.RadioGroup>
          <DropdownMenu.Checkbox onChange={onChange} value="single" label="single" />
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    const checkboxes = screen.getAllByRole('menuitemcheckbox');
    const radios = screen.getAllByRole('menuitemradio');
    expect(checkboxes).toHaveLength(4);
    expect(radios).toHaveLength(2);
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Radios' })).toContainElement(radios[0]);
    expect(checkboxes[0]).toHaveFocus();

    await user.keyboard('[ArrowDown][Space]');
    expect(onChange).toHaveBeenNthCalledWith(1, ['check-1'], 'checkboxes', 'check-1');

    await user.keyboard('[ArrowDown][ArrowDown]');
    expect(radios[0]).toHaveFocus();

    await user.keyboard('[ArrowDown]');
    expect(radios[1]).toHaveFocus();
    expect(onChange).toHaveBeenCalledTimes(1);

    await user.keyboard('[ArrowDown]');
    expect(checkboxes[3]).toHaveFocus();

    await user.keyboard('[ArrowUp][Space]');
    expect(onChange).toHaveBeenNthCalledWith(2, 'radio-2');
  });

  it('should throw when a plain Checkbox is rendered in the menu', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <DropdownMenu defaultOpen>
          <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <Checkbox value="plain" />
          </DropdownMenu.Content>
        </DropdownMenu>
      )
    ).toThrow('DropdownMenu: all Radio and Checkbox components should come from DropdownMenu');
    console.error.mockRestore();
  });

  it('should throw when the content is rendered outside a DropdownMenu', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<DropdownMenu.Content>Item</DropdownMenu.Content>)).toThrow(
      'DropdownMenu: Did you forget to wrap your menu with <DropdownMenu /> ?'
    );
    console.error.mockRestore();
  });

  it('should label groups by their title and render dividers as separators', async () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Group title="Admins">
            <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.Divider />
          <DropdownMenu.Label>Label</DropdownMenu.Label>
          <DropdownMenu.Group>
            <DropdownMenu.Item>Item 2</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    expect(screen.getByRole('group', { name: 'Admins' })).toContainElement(
      screen.getByRole('menuitem', { name: 'Item 1' })
    );
    expect(screen.getByRole('menuitem', { name: 'Item 2' }).parentElement).not.toHaveAttribute('aria-labelledby');
    expect(screen.getByRole('separator')).toHaveClass('aui--dropdown-divider');
    expect(screen.getByText('Label')).toHaveClass('aui--dropdown-label');
  });

  it('should collapse and expand a collapsible group', async () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Group title="Group" collapsible defaultCollapsed>
            <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    expect(screen.getByTestId('panel-wrapper')).toHaveClass('aui--dropdown-group collapsed');

    await user.click(screen.getByRole('button', { name: 'Group' }));
    expect(screen.getByTestId('panel-wrapper')).not.toHaveClass('collapsed');
  });

  it('should move between collapsible group headers and items with the arrow keys', async () => {
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Group title="Group 1" collapsible>
            <DropdownMenu.Item>Item 1</DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.Group title="Group 2" collapsible>
            <DropdownMenu.Item>Item 2</DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu>
    );

    await user.click(getTrigger());
    expect(screen.getByRole('button', { name: 'Group 1' })).toHaveFocus();

    await user.keyboard('[ArrowDown]');
    expect(screen.getByRole('menuitem', { name: 'Item 1' })).toHaveFocus();

    await user.keyboard('[ArrowDown]');
    expect(screen.getByRole('button', { name: 'Group 2' })).toHaveFocus();

    await user.keyboard('[ArrowUp][ArrowUp]');
    expect(screen.getByRole('button', { name: 'Group 1' })).toHaveFocus();
  });

  describe('submenus', () => {
    it('should open with ArrowRight and close with ArrowLeft, giving focus back to its trigger', async () => {
      render(<NestedMenu />);

      await user.tab();
      await user.keyboard('[Enter]');
      await user.keyboard('[ArrowDown]');
      const subMenuTrigger = screen.getByRole('menuitem', { name: 'Sub Menu' });
      expect(subMenuTrigger).toHaveFocus();
      expect(subMenuTrigger).toHaveAttribute('aria-haspopup', 'menu');

      await user.keyboard('[ArrowRight]');
      expect(screen.getAllByRole('menu')).toHaveLength(2);
      expect(subMenuTrigger).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByRole('menuitem', { name: 'Sub Item 1' })).toHaveFocus();
      expect(screen.getByRole('menu', { name: 'Sub Menu' })).toBeInTheDocument();

      await user.keyboard('[ArrowLeft]');
      expect(screen.getAllByRole('menu')).toHaveLength(1);
      expect(subMenuTrigger).toHaveFocus();
    });

    it('should leave ArrowLeft to other controls in the submenu', async () => {
      render(
        <DropdownMenu>
          <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu submenu>
              <DropdownMenu.Trigger>Sub Menu</DropdownMenu.Trigger>
              <DropdownMenu.Content>
                <DropdownMenu.Item>Sub Item 1</DropdownMenu.Item>
                <DropdownMenu.ItemContainer>
                  <input aria-label="Search" />
                </DropdownMenu.ItemContainer>
              </DropdownMenu.Content>
            </DropdownMenu>
          </DropdownMenu.Content>
        </DropdownMenu>
      );

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(screen.getByRole('textbox', { name: 'Search' }));
      await user.keyboard('ab[ArrowLeft]');
      expect(screen.getAllByRole('menu')).toHaveLength(2);
      expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus();
    });

    it('should close only the submenu with Escape', async () => {
      render(<NestedMenu />);

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      expect(screen.getAllByRole('menu')).toHaveLength(2);

      await user.keyboard('[Escape]');
      expect(screen.getAllByRole('menu')).toHaveLength(1);
      expect(screen.getByRole('menuitem', { name: 'Sub Menu' })).toHaveFocus();

      await user.keyboard('[Escape]');
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(getTrigger()).toHaveFocus();
    });

    it('should close every menu when a submenu item is clicked', async () => {
      render(<NestedMenu />);

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(screen.getByRole('menuitem', { name: 'Sub Item 1' }));
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(getTrigger()).toHaveFocus();
    });

    it('should inherit closeOnItemClick from the parent menu', async () => {
      render(<NestedMenu closeOnItemClick={false} />);

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(screen.getByRole('menuitem', { name: 'Sub Item 1' }));
      expect(screen.getAllByRole('menu')).toHaveLength(2);
    });

    it('should close only the submenu when the parent menu is clicked', async () => {
      render(<NestedMenu />);

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(screen.getAllByRole('menu')[0]);
      expect(screen.getAllByRole('menu')).toHaveLength(1);
    });

    it('should close every menu on a click outside', async () => {
      render(
        <>
          <NestedMenu />
          <button>Outside</button>
        </>
      );

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(screen.getByRole('button', { name: 'Outside' }));
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Outside' })).toHaveFocus();
    });

    it('should close every menu when the root trigger is clicked', async () => {
      render(<NestedMenu />);

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(getTrigger());
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    it('should toggle the submenu from its trigger', async () => {
      render(<NestedMenu />);

      await user.click(getTrigger());
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      await user.click(screen.getByRole('menuitem', { name: 'Sub Menu' }));
      expect(screen.getAllByRole('menu')).toHaveLength(1);
    });

    it('should only become a submenu with the submenu prop', async () => {
      render(
        <DropdownMenu>
          <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.ItemContainer>
              <DropdownMenu>
                <DropdownMenu.Trigger>Nested</DropdownMenu.Trigger>
                <DropdownMenu.Content>
                  <DropdownMenu.Item>Nested item</DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu>
            </DropdownMenu.ItemContainer>
          </DropdownMenu.Content>
        </DropdownMenu>
      );

      await user.click(getTrigger());
      const nestedTrigger = screen.getByRole('button', { name: 'Nested' });
      expect(nestedTrigger).not.toHaveClass('aui--dropdown-item');

      nestedTrigger.focus();
      await user.keyboard('[ArrowRight]');
      expect(screen.getAllByRole('menu')).toHaveLength(1);
    });
  });
});
