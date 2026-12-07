import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Textarea from '.';

const Resettable = ({ value: valueProp = '', ...rest }) => {
  const [value, setValue] = React.useState(() => valueProp);
  return (
    <>
      <button type="button" onClick={() => setValue('')}>
        Reset
      </button>
      <Textarea {...rest} value={value} onChange={(e) => setValue(e.target.value)} />
    </>
  );
};

it('should render a textarea element', () => {
  render(<Textarea />);
  expect(screen.getByTestId('textarea-area')).toBeInTheDocument();
});

it('should render a countdown span when maxLength is specified', () => {
  render(<Textarea maxLength={120} statusClass="someclass" />);
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('120 characters remaining');
  expect(screen.getByTestId('textarea-span')).toHaveClass('someclass');
});

it('should render a countdown span when maxLength is specified with a value', () => {
  render(<Textarea maxLength={120} statusClass="someclass" value="test" />);
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('116 characters remaining');
  expect(screen.getByTestId('textarea-span')).toHaveClass('someclass');
});

it('should give additional className to the textarea', () => {
  render(<Textarea maxLength={120} className="someclass" />);
  expect(screen.getByTestId('textarea-area')).toHaveClass('form-control someclass');
});

it('should trigger onChange handler', async () => {
  const props = { onChange: jest.fn(), maxLength: 120 };
  render(<Textarea {...props} />);
  expect(props.onChange).toHaveBeenCalledTimes(0);
  await user.type(screen.getByTestId('textarea-area'), 'a');
  expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('should update the remaining character count on textarea change', async () => {
  render(<Textarea maxLength={120} />);
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('120 characters remaining');
  await user.type(screen.getByTestId('textarea-area'), 'abcde');
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('115 characters remaining');
});

it('should update the remaining character count when a controlled value is reset to empty', async () => {
  render(<Resettable value="abcde" maxLength={120} />);
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('115 characters remaining');

  await user.click(screen.getByText('Reset'));
  expect(screen.getByTestId('textarea-area')).toHaveValue('');
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('120 characters remaining');

  await user.type(screen.getByTestId('textarea-area'), 'ab');
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('118 characters remaining');
});

it('should keep the remaining character count in line with a controlled value when the parent rejects input', async () => {
  render(<Textarea maxLength={120} value="abc" onChange={_.noop} />);
  await user.type(screen.getByTestId('textarea-area'), 'x');
  expect(screen.getByTestId('textarea-area')).toHaveValue('abc');
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('117 characters remaining');
});

it('should update the remaining character count when maxLength changes for the same value', () => {
  const { rerender } = render(<Textarea maxLength={120} value="abc" onChange={_.noop} />);
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('117 characters remaining');
  rerender(<Textarea maxLength={100} value="abc" onChange={_.noop} />);
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('97 characters remaining');
});

it('should count down while typing in a controlled textarea that accepts input', async () => {
  render(<Resettable maxLength={120} />);
  await user.type(screen.getByTestId('textarea-area'), 'abcd');
  expect(screen.getByTestId('textarea-span')).toHaveTextContent('116 characters remaining');
});

it('should not update the remaining character count when maxLength is not specified', async () => {
  render(<Textarea />);
  expect(screen.queryByTestId('textarea-span')).not.toBeInTheDocument();
  await user.type(screen.getByTestId('textarea-area'), 'abcde');
  expect(screen.queryByTestId('textarea-span')).not.toBeInTheDocument();
});

it('should pass on additional props to textarea element', () => {
  render(<Textarea placeholder="hello" maxLength={120} />);

  expect(screen.getByTestId('textarea-area')).toHaveAttribute('maxLength', '120');
  expect(screen.getByTestId('textarea-area')).toHaveAttribute('placeholder', 'hello');
});
