import fs from 'fs';
import path from 'path';
import postcss from 'postcss';
import React from 'react';
import { render, screen, user, within, act } from 'testing';
import postcssConfig from '../../../postcss.config.cjs';
import Button from './';
import invariant from '../../invariant';

jest.mock('../../invariant');

it('should render Button', () => {
  render(<Button>Test</Button>);
  expect(screen.getByTestId('button-wrapper')).toBeInTheDocument();
});

it('should support className prop', () => {
  render(<Button className="all the-classes">Test</Button>);
  expect(screen.getByTestId('button-wrapper')).toHaveClass('aui--button all the-classes');
});

it('should support valid html attributes', () => {
  render(<Button id="button-id">Test</Button>);

  expect(screen.getByTestId('button-wrapper')).toHaveAttribute('id', 'button-id');
});

it('should render inverse button with inverse variant', () => {
  render(<Button variant="inverse">Test</Button>);
  expect(screen.getByTestId('button-wrapper')).toHaveClass('aui--button aui-inverse aui-default');
});

it('should render large button with size="large" prop', () => {
  render(<Button size="large">Test</Button>);
  expect(screen.getByTestId('button-wrapper')).toHaveClass('aui--button aui-large aui-default aui-inverse');
});

it('should throw if using color on link variant', () => {
  render(
    <Button variant="link" color="success" size="large">
      Test
    </Button>
  );
  expect(invariant).toHaveBeenCalledWith(
    false,
    'Button: buttons with the "link" variant do not inherit size and color properties.'
  );
});

it('should throw when round with child or no icon', () => {
  render(<Button round>Test</Button>);
  expect(invariant).toHaveBeenCalledWith(false, 'Button: round can only be used with an icon and no children.');
});

it('should apply round button when icon exists and no child', () => {
  render(<Button color="primary" aria-label="icon" round icon={<div>icon</div>} />);
  expect(screen.getByTestId('button-wrapper')).toHaveClass('aui--button aui-primary aui-round');
});

it('should throw when an aria-label is required', () => {
  render(<Button icon={<div />} />);
  expect(invariant).toHaveBeenCalledWith(
    false,
    'Button: an aria-label or aria-labelledby is required on icon buttons.'
  );
});

it('should throw for deprecated primary props', () => {
  render(<Button theme="primary">Test</Button>);
  expect(invariant).toHaveBeenCalledWith(
    false,
    'Button: The theme prop has been deprecated. Please use color instead.'
  );
});

it('should throw for deprecated inverse props', () => {
  render(<Button inverse>Test</Button>);
  expect(invariant).toHaveBeenCalledWith(
    false,
    'Button: The inverse prop has been deprecated. Please use variant="inverse" instead.'
  );
});

it('should render the icon after the children with iconPosition="right"', () => {
  render(
    <Button icon={<div>icon</div>} iconPosition="right">
      Test
    </Button>
  );
  expect(screen.getByTestId('button-wrapper').firstElementChild).toHaveClass('aui-children-container');
  expect(screen.getByTestId('button-wrapper').lastElementChild).toBe(screen.getByClass('aui-icon-container'));
});

it('should forward its ref to the button element', () => {
  const ref = React.createRef();
  render(<Button ref={ref}>Test</Button>);
  expect(ref.current).toBe(screen.getByTestId('button-wrapper'));
});

it('should keep its name in prop type warnings', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  render(<Button iconPosition="middle">Test</Button>);
  expect(console.error).toHaveBeenCalledWith(
    expect.any(String),
    'prop',
    expect.stringContaining('supplied to `Button`'),
    expect.any(String)
  );
  console.error.mockRestore();
});

it('should apply icon', () => {
  render(<Button icon={<div data-testid="icon-content">icon</div>}>Test</Button>);
  expect(within(screen.getByClass('aui-icon-container')).getByTestId('icon-content')).toBeInTheDocument();
  expect(screen.getByTestId('button-wrapper')).toHaveClass('aui--button aui-default aui-inverse');
});

it('should apply loading class to non-round icon container', () => {
  render(<Button isLoading aria-label="icon" icon={<div data-testid="icon-content">icon</div>} />);
  expect(screen.getByTestId('icon-content').parentElement).toHaveClass('aui-icon-container is-loading');
});

it('should support data-test-selectors', () => {
  render(<Button dts="test-button">Test</Button>);
  expect(screen.getByTestId('button-wrapper')).toHaveAttribute('data-test-selector', 'test-button');
});

it('should render disabled button', () => {
  render(<Button disabled>Test</Button>);
  expect(screen.getByTestId('button-wrapper')).toBeDisabled();
});

it('should render Spinner if isLoading is true', () => {
  render(<Button isLoading />);
  expect(screen.getByTestId('button-spinner-wrapper')).toBeInTheDocument();
});

it('should only allow size medium or small on Spinner', () => {
  render(<Button isLoading size="large" />);
  expect(screen.getByTestId('spinner')).toHaveClass('spinner-medium');
});

it('should call onClick when clicked', async () => {
  const onClick = jest.fn();
  render(<Button onClick={onClick}>Test</Button>);
  await user.click(screen.getByRole('button', { name: 'Test' }));
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should not call onClick when disabled', async () => {
  const onClick = jest.fn();
  render(
    <Button disabled onClick={onClick}>
      Test
    </Button>
  );
  await user.click(screen.getByRole('button', { name: 'Test' }));
  expect(onClick).not.toHaveBeenCalled();
});

it('should not submit an enclosing form by default', async () => {
  const onSubmit = jest.fn((event) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button>Test</Button>
    </form>
  );
  await user.click(screen.getByRole('button', { name: 'Test' }));
  expect(onSubmit).not.toHaveBeenCalled();
});

it('should submit an enclosing form when type is submit', async () => {
  const onSubmit = jest.fn((event) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit">Test</Button>
    </form>
  );
  await user.click(screen.getByRole('button', { name: 'Test' }));
  expect(onSubmit).toHaveBeenCalledTimes(1);
});

it('should throw when given an href', () => {
  render(<Button href="/home">Test</Button>);
  expect(invariant).toHaveBeenCalledWith(false, 'Button: should not be used for href links. Use an <Anchor/> instead.');
});

it('should keep focus on a focused button when it starts loading', async () => {
  const { rerender } = render(<Button>Save</Button>);
  await user.tab();
  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveFocus();

  rerender(<Button isLoading>Save</Button>);

  expect(button).toBeEnabled();
  expect(button).toHaveFocus();
  act(() => button.blur());
  await user.tab();
  expect(button).toHaveFocus();
});

it('should ignore clicks, Enter and Space while loading', async () => {
  const onClick = jest.fn();
  const onParentClick = jest.fn();
  const renderButton = (isLoading) => (
    <div onClick={onParentClick}>
      <Button isLoading={isLoading} onClick={onClick}>
        Save
      </Button>
    </div>
  );
  const { rerender } = render(renderButton(true));
  const button = screen.getByRole('button', { name: 'Save' });

  await user.click(button);
  await user.keyboard('{Enter}');
  await user.keyboard(' ');
  expect(onClick).not.toHaveBeenCalled();
  expect(onParentClick).not.toHaveBeenCalled();

  rerender(renderButton(false));
  await user.click(button);
  await user.keyboard('{Enter}');
  await user.keyboard(' ');
  expect(onClick).toHaveBeenCalledTimes(3);
  expect(onParentClick).toHaveBeenCalledTimes(3);
});

it('should not submit its form while loading', async () => {
  const onSubmit = jest.fn((event) => event.preventDefault());
  const renderForm = (isLoading) => (
    <form onSubmit={onSubmit}>
      <input aria-label="Name" />
      <Button type="submit" isLoading={isLoading}>
        Save
      </Button>
    </form>
  );
  const { rerender } = render(renderForm(true));

  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Ada{Enter}');
  await user.click(screen.getByRole('button', { name: 'Save' }));
  await user.keyboard('{Enter}');
  expect(onSubmit).not.toHaveBeenCalled();

  rerender(renderForm(false));
  await user.type(screen.getByRole('textbox', { name: 'Name' }), '{Enter}');
  expect(onSubmit).toHaveBeenCalledTimes(1);
});

it('should keep its classes and set aria-disabled and aria-busy while loading', () => {
  const { rerender } = render(<Button color="primary">Save</Button>);
  const button = screen.getByRole('button', { name: 'Save' });
  const idleClassName = button.className;
  expect(button).not.toHaveAttribute('aria-disabled');
  expect(button).not.toHaveAttribute('aria-busy');

  rerender(
    <Button color="primary" isLoading>
      Save
    </Button>
  );

  expect(button).toHaveAttribute('class', idleClassName);
  expect(button).toHaveAttribute('aria-disabled', 'true');
  expect(button).toHaveAttribute('aria-busy', 'true');
});

it('should keep a consumer aria-disabled and aria-busy while idle, and override them while loading', () => {
  const { rerender } = render(
    <Button aria-disabled="true" aria-busy="false">
      Save
    </Button>
  );
  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveAttribute('aria-disabled', 'true');
  expect(button).toHaveAttribute('aria-busy', 'false');

  rerender(
    <Button aria-disabled={false} aria-busy={false} isLoading>
      Save
    </Button>
  );
  expect(button).toHaveAttribute('aria-disabled', 'true');
  expect(button).toHaveAttribute('aria-busy', 'true');
});

it('should render native disabled when disabled is set while loading', () => {
  render(
    <Button disabled isLoading>
      Save
    </Button>
  );
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
});

describe('with its stylesheet', () => {
  let style;

  beforeAll(async () => {
    const from = path.join(__dirname, 'styles.css');
    const { css } = await postcss(postcssConfig.plugins).process(fs.readFileSync(from, 'utf8'), { from });
    style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);
  });

  afterAll(() => style.remove());

  it('should keep the label in the accessible name while loading', () => {
    render(<Button isLoading>Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('aria-busy', 'true');
  });

  it('should hide the label and show the spinner while loading', () => {
    render(<Button isLoading>Save</Button>);
    expect(screen.getByText('Save')).not.toBeVisible();
    expect(screen.getByTestId('spinner')).toBeVisible();
  });

  it('should keep the aria-label of an icon button while loading', () => {
    render(<Button isLoading aria-label="Expand" icon={<svg data-testid="icon" />} />);
    expect(screen.getByRole('button', { name: 'Expand' })).toBeInTheDocument();
    expect(screen.getByTestId('icon')).not.toBeVisible();
    expect(screen.getByTestId('spinner')).toBeVisible();
  });

  it('should look disabled while loading', () => {
    render(<Button isLoading>Save</Button>);
    expect(screen.getByRole('button')).toHaveStyle({ cursor: 'not-allowed' });
  });
});
