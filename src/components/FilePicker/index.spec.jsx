import React from 'react';
import { fireEvent, render, screen, user } from 'testing';
import FilePicker from '.';

const ControlledFilePicker = ({ initialValue }) => {
  const [value, setValue] = React.useState(initialValue);
  return (
    <>
      <FilePicker onSelect={jest.fn()} onChange={setValue} value={value} />
      <button type="button" onClick={() => setValue('')}>
        Clear
      </button>
    </>
  );
};

it('should render with defaults', () => {
  render(<FilePicker onSelect={jest.fn()} />);
  expect(screen.getByTestId('file-picker-wrapper')).toHaveClass('filepicker-component');

  expect(screen.getByTestId('file-picker-form-control')).toHaveClass('aui-file-input');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('placeholder', 'No file selected');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', '');
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.getByTestId('file-picker-form-control')).toBeDisabled();
  expect(screen.getByTestId('file-picker-form-control')).not.toHaveClass('aui-clickable');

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
  const onChange = jest.fn();
  render(<FilePicker onSelect={onSelect} onChange={onChange} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  expect(() => fireEvent.change(fileInput, { target: { files: [] } })).not.toThrow();

  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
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

it('should ignore another selection until the file is removed', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  const firstFile = new File(['first'], 'first.png', { type: 'image/png' });
  await user.upload(fileInput, firstFile);

  const secondFile = new File(['second'], 'second.png', { type: 'image/png' });
  await user.upload(fileInput, secondFile);

  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(onSelect).toHaveBeenCalledWith(firstFile);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('first.png');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', 'first.png');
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
  expect(screen.getByDts('test-file-picker-input')).toBe(screen.getByTestId('file-picker-input-button-input'));
});

it('should name the remove button after the selected file', async () => {
  render(<FilePicker onSelect={jest.fn()} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);

  expect(screen.getByRole('button', { name: 'Remove test.png' })).toBeInTheDocument();
});

it('should rename the remove button after another file is selected', async () => {
  render(<FilePicker onSelect={jest.fn()} />);

  const fileInput = screen.getByTestId('file-picker-input-button-input');
  await user.upload(fileInput, new File(['test'], 'test.png', { type: 'image/png' }));
  await user.click(screen.getByRole('button', { name: 'Remove test.png' }));
  await user.upload(fileInput, new File(['other'], 'other.png', { type: 'image/png' }));

  expect(screen.getByRole('button', { name: 'Remove other.png' })).toBeInTheDocument();
});

it('should name the remove button after `value`', () => {
  render(<FilePicker onSelect={jest.fn()} value="contract.pdf" />);
  expect(screen.getByRole('button', { name: 'Remove contract.pdf' })).toBeInTheDocument();
});

it('should move focus to the select button when the file is removed by click', async () => {
  render(<FilePicker onSelect={jest.fn()} />);

  await user.upload(screen.getByTestId('file-picker-input-button-input'), new File(['test'], 'test.png'));
  await user.click(screen.getByTestId('file-picker-remove-button'));

  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByTestId('file-picker-input-button')).toHaveFocus();
});

it.each(['{Enter}', ' '])('should move focus to the select button when the file is removed with %p', async (key) => {
  render(<ControlledFilePicker initialValue="report.pdf" />);

  await user.tab();
  expect(screen.getByTestId('file-picker-remove-button')).toHaveFocus();

  await user.keyboard(key);

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.getByTestId('file-picker-input-button')).toHaveFocus();
});

it('should move focus to the select button when the parent clears `value` on change', async () => {
  render(<ControlledFilePicker initialValue="report.pdf" />);

  await user.click(screen.getByTestId('file-picker-remove-button'));

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.getByTestId('file-picker-input-button')).toHaveFocus();
});

it('should move focus to the select button when the parent clears `value` after the removal', async () => {
  const onChange = jest.fn();
  const { rerender } = render(<FilePicker onSelect={jest.fn()} onChange={onChange} value="report.pdf" />);

  await user.click(screen.getByTestId('file-picker-remove-button'));
  expect(onChange).toHaveBeenLastCalledWith('');
  expect(screen.getByTestId('file-picker-remove-button')).toHaveFocus();

  rerender(<FilePicker onSelect={jest.fn()} onChange={onChange} value="" />);

  expect(screen.getByTestId('file-picker-input-button')).toHaveFocus();
});

it('should not move focus when the parent clears `value` with nothing focused', () => {
  const { rerender } = render(<FilePicker onSelect={jest.fn()} value="report.pdf" />);
  expect(document.body).toHaveFocus();

  rerender(<FilePicker onSelect={jest.fn()} value="" />);

  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();
  expect(document.body).toHaveFocus();
});

it('should keep focus on the control that cleared `value`', async () => {
  render(<ControlledFilePicker initialValue="report.pdf" />);

  await user.click(screen.getByRole('button', { name: 'Clear' }));

  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Clear' })).toHaveFocus();
});

it('should not move focus when the file is removed while focus is elsewhere', async () => {
  const onRemove = jest.fn();
  render(
    <>
      <FilePicker onSelect={jest.fn()} onRemove={onRemove} />
      <button type="button">Other</button>
    </>
  );

  await user.upload(screen.getByTestId('file-picker-input-button-input'), new File(['test'], 'test.png'));
  screen.getByRole('button', { name: 'Other' }).focus();
  fireEvent.click(screen.getByTestId('file-picker-remove-button'));

  expect(onRemove).toHaveBeenCalledTimes(1);
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Other' })).toHaveFocus();
});

it('should not move focus when the file is removed with nothing focused', () => {
  render(<ControlledFilePicker initialValue="report.pdf" />);

  fireEvent.click(screen.getByTestId('file-picker-remove-button'));

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(document.body).toHaveFocus();
});

it('should move focus only once per removal', async () => {
  const onChange = jest.fn();
  const { rerender } = render(<FilePicker onSelect={jest.fn()} onChange={onChange} value="report.pdf" />);

  await user.click(screen.getByTestId('file-picker-remove-button'));
  rerender(<FilePicker onSelect={jest.fn()} onChange={onChange} value="" />);
  expect(screen.getByTestId('file-picker-input-button')).toHaveFocus();

  screen.getByTestId('file-picker-input-button').blur();
  rerender(<FilePicker onSelect={jest.fn()} onChange={onChange} value="other.pdf" />);
  rerender(<FilePicker onSelect={jest.fn()} onChange={onChange} value="" />);

  expect(document.body).toHaveFocus();
});

it('should not move focus when the parent clears `value` after focus left a rejected removal', async () => {
  const renderPicker = (value) => (
    <>
      <FilePicker onSelect={jest.fn()} onChange={jest.fn()} value={value} />
      <button type="button">Other</button>
    </>
  );
  const { rerender } = render(renderPicker('report.pdf'));

  await user.click(screen.getByTestId('file-picker-remove-button'));
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('report.pdf');

  await user.click(screen.getByRole('button', { name: 'Other' }));
  rerender(renderPicker(''));

  expect(screen.getByRole('button', { name: 'Other' })).toHaveFocus();
});

it('should not move focus when the parent clears `value` after focus left a rejected removal for the page', async () => {
  const { rerender } = render(<FilePicker onSelect={jest.fn()} onChange={jest.fn()} value="report.pdf" />);

  await user.click(screen.getByTestId('file-picker-remove-button'));
  expect(screen.getByTestId('file-picker-remove-button')).toHaveFocus();

  await user.click(document.body);
  rerender(<FilePicker onSelect={jest.fn()} onChange={jest.fn()} value="" />);

  expect(document.body).toHaveFocus();
});

it('should not move focus when another control takes it as the file is removed', async () => {
  const FilePickerWithNotes = () => {
    const [value, setValue] = React.useState('report.pdf');
    return (
      <>
        {value === '' && <input aria-label="Notes" autoFocus />}
        <FilePicker onSelect={jest.fn()} onChange={setValue} value={value} />
      </>
    );
  };
  render(<FilePickerWithNotes />);

  await user.click(screen.getByTestId('file-picker-remove-button'));

  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Notes' })).toHaveFocus();
});

it('should not render the file input inside the select button', () => {
  render(<FilePicker onSelect={jest.fn()} />);
  expect(screen.getByTestId('file-picker-input-button')).not.toContainElement(
    screen.getByTestId('file-picker-input-button-input')
  );
});

it('should call `onChange` with the file name when a file is selected and with an empty string when removed', async () => {
  const onChange = jest.fn();
  render(<FilePicker onSelect={jest.fn()} onChange={onChange} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenLastCalledWith('test.png');

  await user.click(screen.getByTestId('file-picker-remove-button'));
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenLastCalledWith('');
});

it('should show `value` as the file name, with the remove button and the select button disabled', () => {
  render(<FilePicker onSelect={jest.fn()} value="report.pdf" />);

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('report.pdf');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', 'report.pdf');
  expect(screen.getByTestId('file-picker-remove-button')).toBeInTheDocument();
  expect(screen.getByTestId('file-picker-input-button')).toBeDisabled();
});

it('should show the placeholder and enable selecting when `value` is an empty string', () => {
  render(<FilePicker onSelect={jest.fn()} value="" />);

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('placeholder', 'No file selected');
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();
});

it('should show the selected file name when `value` is null', async () => {
  render(<FilePicker onSelect={jest.fn()} value={null} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('test.png');
});

it('should keep showing `value` until the parent changes it', async () => {
  const onSelect = jest.fn();
  const onChange = jest.fn();
  const onRemove = jest.fn();
  const { rerender } = render(<FilePicker onSelect={onSelect} onChange={onChange} onRemove={onRemove} value="" />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  expect(onSelect).toHaveBeenCalledWith(file);
  expect(onChange).toHaveBeenLastCalledWith('test.png');
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();

  rerender(<FilePicker onSelect={onSelect} onChange={onChange} onRemove={onRemove} value="renamed.png" />);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('renamed.png');

  await user.click(screen.getByTestId('file-picker-remove-button'));
  expect(onChange).toHaveBeenLastCalledWith('');
  expect(onRemove).toHaveBeenCalledTimes(1);
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('renamed.png');
});

it('should accept another file when the parent keeps `value` empty', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} value="" />);

  const firstFile = new File(['first'], 'first.exe', { type: 'application/octet-stream' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), firstFile);
  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();

  const secondFile = new File(['second'], 'second.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), secondFile);
  expect(onSelect).toHaveBeenCalledTimes(2);
  expect(onSelect).toHaveBeenLastCalledWith(secondFile);
});

it('should ignore another selection while `value` shows a file name', async () => {
  const onSelect = jest.fn();
  const onChange = jest.fn();
  render(<FilePicker onSelect={onSelect} onChange={onChange} value="report.pdf" />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);

  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('report.pdf');
});

it('should accept the same file again while the parent keeps `value` empty', async () => {
  const onSelect = jest.fn();
  render(<FilePicker onSelect={onSelect} value="" />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  expect(onSelect).toHaveBeenCalledTimes(2);
});

it('should accept the same file again after the parent clears `value`', async () => {
  const onSelect = jest.fn();
  const { rerender } = render(<FilePicker onSelect={onSelect} value="" />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  rerender(<FilePicker onSelect={onSelect} value="test.png" />);
  rerender(<FilePicker onSelect={onSelect} value="" />);

  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  expect(onSelect).toHaveBeenCalledTimes(2);
});

it('should not show a file the parent left out of `value` after `value` is unset', async () => {
  const onSelect = jest.fn();
  const { rerender } = render(<FilePicker onSelect={onSelect} value="" />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  rerender(<FilePicker onSelect={onSelect} />);

  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('');
  expect(screen.queryByTestId('file-picker-remove-button')).not.toBeInTheDocument();
  expect(screen.getByTestId('file-picker-input-button')).toBeEnabled();
});

it('should call `onClick` when the file name is clicked', async () => {
  const onClick = jest.fn();
  render(<FilePicker onSelect={jest.fn()} onClick={onClick} value="report.pdf" />);

  expect(screen.getByTestId('file-picker-form-control')).toBeEnabled();
  expect(screen.getByTestId('file-picker-form-control')).toHaveClass('aui-file-input aui-clickable');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('type', 'button');
  expect(screen.getByTestId('file-picker-form-control')).toHaveAttribute('title', 'report.pdf');

  await user.click(screen.getByTestId('file-picker-form-control'));
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should let keyboard users focus and activate the file name', async () => {
  const onClick = jest.fn();
  render(<FilePicker onSelect={jest.fn()} onClick={onClick} value="report.pdf" />);

  await user.tab();
  expect(screen.getByRole('button', { name: 'report.pdf' })).toHaveFocus();

  await user.keyboard('{Enter}');
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should keep the file name a disabled field when `onClick` is not set', async () => {
  render(<FilePicker onSelect={jest.fn()} />);

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  expect(screen.getByTestId('file-picker-form-control')).toBeDisabled();
  expect(screen.getByTestId('file-picker-form-control')).toHaveValue('test.png');
  expect(screen.getByTestId('file-picker-form-control')).not.toHaveClass('aui-clickable');
});

it('should make the selected file name clickable when the picker is disabled', async () => {
  const onClick = jest.fn();
  render(<FilePicker onSelect={jest.fn()} onClick={onClick} value="report.pdf" disabled />);

  await user.click(screen.getByTestId('file-picker-form-control'));
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('should not call `onClick` when no file name is shown', async () => {
  const onClick = jest.fn();
  render(<FilePicker onSelect={jest.fn()} onClick={onClick} />);

  expect(screen.getByTestId('file-picker-form-control')).toBeDisabled();
  expect(screen.getByTestId('file-picker-form-control')).not.toHaveClass('aui-clickable');

  await user.click(screen.getByTestId('file-picker-form-control'));
  expect(onClick).not.toHaveBeenCalled();

  const file = new File(['test'], 'test.png', { type: 'image/png' });
  await user.upload(screen.getByTestId('file-picker-input-button-input'), file);
  await user.click(screen.getByTestId('file-picker-form-control'));
  expect(onClick).toHaveBeenCalledTimes(1);

  await user.click(screen.getByTestId('file-picker-remove-button'));
  await user.click(screen.getByTestId('file-picker-form-control'));
  expect(onClick).toHaveBeenCalledTimes(1);
});
