import React from 'react';
import { render, screen, user } from 'testing';
import invariant from '../../invariant';
import TextInput from '../TextInput';
import FormField from './';

jest.mock('../../invariant');

it('should render FormField', () => {
  render(<FormField>Test</FormField>);
  expect(screen.getByClass('aui--form-field')).toBeInTheDocument();
});

it('should support className prop', () => {
  render(<FormField className="all the-classes">Test</FormField>);
  expect(screen.getByClass('aui--form-field')).toHaveClass('all the-classes');
});

it('should support dts prop', () => {
  render(<FormField dts="test-id">Test</FormField>);

  expect(screen.getByClass('aui--form-field')).toHaveAttribute('data-test-selector', 'test-id');
});

it('should render label and children input', async () => {
  render(
    <FormField label="Name" labelFor="test">
      <TextInput id="test" className="test-input" />
    </FormField>
  );
  expect(screen.getByLabelText('Name')).toHaveClass('aui-input');
  expect(screen.getByClass('aui-form-label')).toHaveTextContent('Name');
});

it('should render full label when given', async () => {
  render(
    <FormField label="Name" labelFor="test" isRequired labelTooltip="tooltip">
      <TextInput id="test" className="test-input" />
    </FormField>
  );
  expect(screen.getByLabelText('Name')).toHaveClass('aui-input');
  expect(screen.getByClass('aui-form-label')).toHaveTextContent('Name');
  expect(screen.getByClass('aui-form-label')).toHaveTextContent('required');

  await user.hover(screen.getByClass('aui-form-label'));
  expect(screen.getByText('tooltip')).toBeInTheDocument();
});

it('should show the label tooltip when the help icon receives focus', async () => {
  render(
    <FormField label="Name" labelFor="test" labelTooltip="tooltip">
      <TextInput id="test" className="test-input" />
    </FormField>
  );

  const icon = screen.getByTestId('help-icon');
  expect(icon).toHaveAttribute('role', 'button');
  expect(icon).toHaveAttribute('tabindex', '0');
  expect(icon).toHaveAttribute('aria-label', 'Help');
  expect(screen.queryByText('tooltip')).not.toBeInTheDocument();

  await user.tab();

  expect(icon).toHaveFocus();
  expect(screen.getByText('tooltip')).toBeInTheDocument();
});

it('should dismiss the label tooltip with Escape and keep focus on the help icon', async () => {
  render(
    <FormField label="Name" labelFor="test" labelTooltip="tooltip">
      <TextInput id="test" className="test-input" />
    </FormField>
  );

  await user.tab();
  expect(screen.getByText('tooltip')).toBeInTheDocument();

  await user.keyboard('[Escape]');
  expect(screen.queryByText('tooltip')).not.toBeInTheDocument();
  expect(screen.getByTestId('help-icon')).toHaveFocus();
});

it('should dismiss a hovered label tooltip with Escape', async () => {
  render(
    <FormField label="Name" labelFor="test" labelTooltip="tooltip">
      <TextInput id="test" className="test-input" />
    </FormField>
  );

  await user.hover(screen.getByTestId('help-icon'));
  expect(screen.getByText('tooltip')).toBeInTheDocument();

  await user.keyboard('[Escape]');
  expect(screen.queryByText('tooltip')).not.toBeInTheDocument();
});

it('should describe the help icon with the label tooltip text', async () => {
  render(
    <FormField label="Name" labelFor="test" labelTooltip="tooltip">
      <TextInput id="test" className="test-input" />
    </FormField>
  );

  await user.tab();

  expect(screen.getByTestId('help-icon')).toHaveAccessibleDescription('tooltip');
  expect(screen.getByRole('tooltip')).toHaveTextContent('tooltip');
});

it('should give each help icon a distinct tooltip id', () => {
  render(
    <>
      <FormField label="Name" labelTooltip="name tooltip">
        <TextInput />
      </FormField>
      <FormField label="Email" labelTooltip="email tooltip">
        <TextInput />
      </FormField>
    </>
  );

  const [first, second] = screen.getAllByTestId('help-icon');
  expect(first.getAttribute('aria-describedby')).not.toEqual(second.getAttribute('aria-describedby'));
});

it('should throw if using labelFor without label', () => {
  render(
    <FormField labelFor="Name">
      <TextInput className="test-input" />
    </FormField>
  );
  expect(invariant).toHaveBeenCalledWith(false, 'FormField: `labelFor` prop requires `label` prop.');
});

it('should throw if using labelTooltip without label', () => {
  render(<FormField labelTooltip="tooltip">Test</FormField>);
  expect(invariant).toHaveBeenCalledWith(false, 'FormField: `labelTooltip` prop requires `label` prop.');
});

it('should throw if using isRequired without label', () => {
  render(<FormField isRequired>Test</FormField>);
  expect(invariant).toHaveBeenCalledWith(false, 'FormField: `isRequired` prop requires `label` prop.');
});
