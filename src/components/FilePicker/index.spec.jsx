import React from 'react';
import { fireEvent, render, screen, user } from 'testing';
import FilePicker from '.';

it('should render with defaults', () => {
  render(<FilePicker onSelect={jest.fn()} />);
  expect(screen.getByTestId('file-picker-wrapper')).toHaveClass('filepicker-component');

  expect(screen.getByTestId('file-picker-form-control')).toHaveClass('aui-file-input');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('placeholder', 'No file selected');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', '');
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');

  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();
  expect(screen.getByTestId('file-picker-input-button-label')).toHaveTextContent('Select');
  expect(screen.getByTestId('file-picker-input-button-input')).toHaveAttribute('type', 'file');
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
});

it('should call `onSelect` and show the file name when a file is selected', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);

  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(onSelect).toHaveBeenCalledWith(file);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('test.png');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', 'test.png');
  expect(screen.getByTestId('file-picker-remove-button')).toBeInTheDocument();
  expect(screen.getByTestId('file-picker-input-button')).toBeDisabled();
});

it('should render a custom label and placeholder', () => {
  render(<FilePicker onSelect={jest.fn()} label="Choose" placeholder="Nothing chosen" />);
  expect(screen.getByTestId('file-picker-input-button-label')).toHaveTextContent('Choose');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('placeholder', 'Nothing chosen');
});

it('should do nothing when a change fires with an empty file list', () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  expect(() => fireEvent.change(fileInput, { target: { files: [] } })).not.toThrow();

  expect(onSelect).not.toHaveBeenCalled();
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
});

it('should clear the file, reset the input and call `onRemove` when the remove button is clicked', async () => {
  const onSelect = jest.fn();
  const onRemove = jest.fn();
  render(<FilePicker onSelect={onSelect} onRemove={onRemove} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(fileInput, file);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('test.png');
  expect(onRemove).not.toHaveBeenCalled();

  await user.click(screen.getByTestId('file-picker-remove-button'));

  expect(onRemove).toHaveBeenCalledTimes(1);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', '');
  expect(fileInput).toHaveValue('');
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();
});

it('should remove the file without `onRemove`', async () => {
  render(<FilePicker onSelect={jest.fn()} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);

  await user.click(screen.getByTestId('file-picker-remove-button'));

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();
});

it('should sync to the latest file when the input changes again', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  const firstFile = new File(['first'], 'first.png', { type: 'image/png' });
  await user.upload(fileInput, firstFile);

  const secondFile = new File(['second'], 'second.png', { type: 'image/png' });
  await user.upload(fileInput, secondFile);

  expect(onSelect).toHaveBeenCalledTimes(2);
  expect(onSelect).toHaveBeenLastCalledWith(secondFile);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('second.png');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', 'second.png');
});

it('should allow selecting a new file after removing one', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  const firstFile = new File(['first'], 'first.png', { type: 'image/png' });
  await user.upload(fileInput, firstFile);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('first.png');

  await user.click(screen.getByTestId('file-picker-remove-button'));

  const secondFile = new File(['second'], 'second.png', { type: 'image/png' });
  await user.upload(fileInput, secondFile);

  expect(onSelect).toHaveBeenCalledTimes(2);
  expect(onSelect).toHaveBeenLastCalledWith(secondFile);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('second.png');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', 'second.png');
});

it('should disable selecting a file when `disabled`', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} disabled />);

  expect(screen.getByTestId('file-picker-input-button')).toBeDisabled();
  expect(screen.getByTestId('file-picker-input-button-input')).toBeDisabled();

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);

  expect(onSelect).not.toHaveBeenCalled();
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
});

it('should keep the selected file removable after the picker is disabled', async () => {
  const onRemove = jest.fn();
  const { rerender } = render(<FilePicker onSelect={jest.fn()} onRemove={onRemove} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  rerender(<FilePicker onSelect={jest.fn()} onRemove={onRemove} disabled />);

  expect(screen.getByTestId('file-picker-input-button')).toBeDisabled();
  await user.click(screen.getByTestId('file-picker-remove-button'));
  expect(onRemove).toHaveBeenCalledTimes(1);
});

it('should open the file dialog when the select button is clicked', async () => {
  render(<FilePicker onSelect={jest.fn()} />);
  const clickSpy = jest.spyOn(screen.getByTestId('file-picker-input-button-input'), 'click');

  await user.click(screen.getByTestId('file-picker-input-button'));

  expect(clickSpy).toHaveBeenCalledTimes(1);
});

it('should map `filter` to the accept attribute of the file input', () => {
  render(<FilePicker onSelect={jest.fn()} filter="image/png,image/jpeg" />);
  expect(screen.getByTestId('file-picker-input-button-input')).toHaveAttribute('accept', 'image/png,image/jpeg');
});

it('should render with `dts` and `isHighlighted`', () => {
  render(<FilePicker onSelect={jest.fn()} dts="test-file-picker-input" isHighlighted />);
  expect(screen.getByTestId('file-picker-wrapper')).toHaveClass('filepicker-component-highlight');
  expect(screen.getByTestId('file-picker-input-button-input')).toHaveAttribute(
    'data-test-selector',
    'test-file-picker-input'
  );
});

it('should give the remove button an accessible name', async () => {
  render(<FilePicker onSelect={jest.fn()} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);

  expect(screen.getByRole('button', { name: 'Remove file' })).toBeInTheDocument();
});

it('should not render the file input inside the select button', () => {
  render(<FilePicker onSelect={jest.fn()} />);
  expect(screen.getByTestId('file-picker-input-button')).not.toContainElement(
    screen.getByTestId('file-picker-input-button-input')
  );
});
