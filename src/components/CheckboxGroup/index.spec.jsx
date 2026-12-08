import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { act, render, screen, within, user } from 'testing';
import CheckboxGroup from '.';
import invariant from '../../invariant';

jest.mock('../../invariant');

let props;
beforeEach(() => {
  props = {
    name: 'checkbox-group-name',
    dts: 'checkbox-group-dts',
    id: 'checkbox-group-id',
    className: 'checkbox-class',
    value: 'checkbox-value-1',
    onChange: jest.fn(),
  };
});

it('should trigger `props.onChange` when the checkbox is clicked', async () => {
  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']}>
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" dts="test-1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" dts="test-2" />
    </CheckboxGroup>
  );
  await user.click(screen.getAllByTestId('checkbox-input')[1]);
  expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('should use getIsChecked function', async () => {
  const getIsCheckedMock = jest.fn();
  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']} getIsChecked={getIsCheckedMock}>
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" dts="test-1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" dts="test-2" />
      <CheckboxGroup.Item value="checkbox-value-3" label="Checkbox 3" dts="test-3" />
    </CheckboxGroup>
  );

  await user.click(screen.getAllByTestId('checkbox-input')[1]);
  expect(getIsCheckedMock).toHaveBeenCalled();
});

it('should work for partial checkbox state', async () => {
  const mockOnChange = jest.fn();
  const getIsChecked = (v) => {
    return v === 'checkbox-value-2' ? 'partial' : false;
  };

  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']} getIsChecked={getIsChecked} onChange={mockOnChange}>
      <CheckboxGroup.All
        values={['checkbox-value-1', 'checkbox-value-2', 'checkbox-value-3']}
        label="Checkbox Parent"
        dts="test-p"
      />
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" dts="test-1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" dts="test-2" />
      <CheckboxGroup.Item value="checkbox-value-3" label="Checkbox 3" dts="test-3" />
    </CheckboxGroup>
  );
  expect(screen.getByDts('test-p')).toBePartiallyChecked();

  const checkbox2 = screen.getByDts('test-2');

  checkbox2.focus();
  expect(checkbox2).toBePartiallyChecked();
  await user.keyboard('[Enter]');

  expect(mockOnChange).toHaveBeenCalledTimes(1);
  expect(mockOnChange).toHaveBeenCalledWith(
    ['checkbox-value-1', 'checkbox-value-2'],
    'checkbox-group-name',
    'checkbox-value-2'
  );
});

it('should trigger onChange with checkbox type', async () => {
  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']}>
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" dts="test-1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" dts="test-2" />
      <CheckboxGroup.Item value="checkbox-value-3" label="Checkbox 3" dts="test-3" />
    </CheckboxGroup>
  );
  const checkbox1 = screen.getByDts('test-1');
  await user.tab();
  expect(checkbox1).toHaveFocus();
  expect(checkbox1).toBeChecked();
  await user.tab();
  await user.keyboard('[Enter]');
  expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('should render checkbox group with props', () => {
  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']}>
      <CheckboxGroup.Item disabled value="checkbox-value-1" label="Checkbox 1" dts="test-1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" dts="test-2" />
    </CheckboxGroup>
  );
  expect(screen.getByDts('test-1')).toHaveTextContent('Checkbox 1');
  expect(screen.getByDts('test-2')).toHaveTextContent('Checkbox 2');

  expect(screen.getAllByTestId('checkbox-input')[0]).toHaveAttribute('type', 'checkbox');
  expect(screen.getAllByTestId('checkbox-input')[0]).toHaveAttribute('name', 'checkbox-group-name');
  expect(screen.getAllByTestId('checkbox-input')[0]).toBeChecked();
});

it('should render with props', () => {
  render(
    <CheckboxGroup name="movies" value={['terminator', 'predator']} className="custom-class" onChange={jest.fn()}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  expect(screen.getByTestId('checkbox-group')).toHaveClass('custom-class');
  expect(screen.getAllByTestId('checkbox')).toHaveLength(3);
});

it('should render checkbox with icons and text', () => {
  render(
    <CheckboxGroup
      variant="box"
      name="movies"
      value={['terminator', 'predator']}
      className="custom-class"
      onChange={jest.fn()}
    >
      <CheckboxGroup.Item value="value" label="label" icon="Icon" />
      <CheckboxGroup.Item value="value-2" label="label" text="text description" />
    </CheckboxGroup>
  );
  expect(screen.getByText('text description')).toBeInTheDocument();
  expect(screen.getByText('Icon')).toBeInTheDocument();
});

it('should override checkbox items prop', () => {
  render(
    <CheckboxGroup variant="box" name="movies" value={['terminator', 'predator']} onChange={jest.fn()}>
      <CheckboxGroup.Item value="value" label="label" variant="default" />
    </CheckboxGroup>
  );

  expect(invariant).toHaveBeenCalledWith(
    false,
    'CheckboxGroup.Item: variant will be overridden by CheckboxGroup variant'
  );
});

it('should handle checkbox change events when adding selection', async () => {
  const onChangeGroup = jest.fn();
  render(
    <CheckboxGroup name="movies" value={['terminator', 'predator']} onChange={onChangeGroup}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  await user.click(screen.getAllByTestId('checkbox-input')[0]);
  expect(onChangeGroup).toHaveBeenCalledTimes(1);
  expect(onChangeGroup).toHaveBeenCalledWith(['predator'], 'movies', 'terminator');
});

it('should handle checkbox change events when removing selection', async () => {
  const onChangeGroup = jest.fn();
  render(
    <CheckboxGroup name="movies" value={['terminator', 'predator']} onChange={onChangeGroup}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  await user.click(screen.getAllByTestId('checkbox-input')[2]);
  expect(onChangeGroup).toHaveBeenCalledTimes(1);
  expect(onChangeGroup).toHaveBeenCalledWith(['terminator', 'predator', 'soundofmusic'], 'movies', 'soundofmusic');
});

it('should return null if there is a boolean child', () => {
  render(
    <CheckboxGroup name="movies" value={['test']} onChange={jest.fn()}>
      {false && <CheckboxGroup.Item label="The Terminator" value="terminator" />}
      <CheckboxGroup.Item label="Predator" value="predator" />
    </CheckboxGroup>
  );

  expect(screen.getByTestId('checkbox-group')).toBeInTheDocument();
});

it('should be able to check all options when none is checked', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(['terminator', 'predator', 'soundofmusic'], 'movies');
});

it('should be able to uncheck all options when all are checked', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={['terminator', 'predator', 'soundofmusic']} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith([], 'movies');
});

it('should be able to uncheck all options when some is checked', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={['terminator']} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(['terminator', 'predator', 'soundofmusic'], 'movies');
});

it('should work with nested checkbox group', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />

      <CheckboxGroup>
        <CheckboxGroup.Item label="Lung Cancer Late" dts="target" value="Lung Cancer Late" />
        <CheckboxGroup.Item label="Lung Cancer Early" value="Lung Cancer Early" />
      </CheckboxGroup>
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(['Lung Cancer Late'], 'movies', 'Lung Cancer Late');
});

it('should be able to select nested all', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />

      <CheckboxGroup>
        <CheckboxGroup.All label="All" dts="target" values={['Lung Cancer Late', 'Lung Cancer Early']} />
        <CheckboxGroup.Item label="Lung Cancer Late" value="Lung Cancer Late" />
        <CheckboxGroup.Item label="Lung Cancer Early" value="Lung Cancer Early" />
      </CheckboxGroup>
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(['Lung Cancer Late', 'Lung Cancer Early'], 'movies');
});

it('should work when there is an initial value', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={['terminator']} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  expect(checkbox).toBeChecked();
});

it('should work when the values are updated', async () => {
  const Component = () => {
    const [value, setValue] = React.useState([]);
    const [allValues, setAllValues] = React.useState(['terminator', 'predator', 'soundofmusic']);

    return (
      <CheckboxGroup name="movies" value={value} onChange={setValue}>
        <CheckboxGroup.All label="All" values={allValues} />
        {allValues.map((item) => (
          <CheckboxGroup.Item key={item} label={item} value={item} />
        ))}
        <button
          data-testid="button"
          onClick={() => {
            setAllValues((prev) => [...prev, 'batman']);
          }}
        >
          Change All
        </button>
      </CheckboxGroup>
    );
  };

  render(<Component />);

  const items = screen.queryAllByTestId('checkbox');
  expect(items[0]).not.toBeChecked();

  await user.click(within(items[1]).getByTestId('checkbox-input'));
  await user.click(within(items[2]).getByTestId('checkbox-input'));
  await user.click(within(items[3]).getByTestId('checkbox-input'));
  expect(items[0]).toBeChecked();

  await user.click(screen.getByTestId('button'));

  // plugin does not support mixed state yet
  // eslint-disable-next-line jest-dom/prefer-checked
  expect(items[0]).toHaveAttribute('aria-checked', 'mixed');
});

it('should not throw when an item is clicked without onChange', async () => {
  render(
    <CheckboxGroup name="movies" value={['terminator']}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
    </CheckboxGroup>
  );

  await user.click(screen.getAllByTestId('checkbox-input')[1]);
  expect(screen.getAllByTestId('checkbox-input')[1]).toBeInTheDocument();
});

it('should not throw when All is clicked with a partial selection and no onChange', async () => {
  render(
    <CheckboxGroup name="movies" value={['terminator']}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
    </CheckboxGroup>
  );

  await user.click(within(screen.getByDts('target')).getByTestId('checkbox-input'));
  expect(screen.getByTestId('checkbox-group')).toBeInTheDocument();
});

it('should not throw when All is clicked with a full selection and no onChange', async () => {
  render(
    <CheckboxGroup name="movies" value={['terminator', 'predator']}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
    </CheckboxGroup>
  );

  await user.click(within(screen.getByDts('target')).getByTestId('checkbox-input'));
  expect(screen.getByTestId('checkbox-group')).toBeInTheDocument();
});

it('should disable checkbox group all when every one of its values is disabled', () => {
  render(
    <CheckboxGroup name="movies" value={[]} onChange={jest.fn()}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} />
      <CheckboxGroup.Item label="Predator" value="predator" dts="predator" disabled />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" disabled />
      <CheckboxGroup.Item label="The Terminator" value="terminator" disabled />
    </CheckboxGroup>
  );
  expect(within(screen.getByDts('predator')).getByTestId('checkbox-input')).toBeDisabled();
  expect(within(screen.getByDts('target')).getByTestId('checkbox-input')).toBeDisabled();
});

it('should not select disabled checkbox item', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" disabled />
      <CheckboxGroup.Item label="Predator" value="predator" />
      <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(['predator', 'soundofmusic'], 'movies');
});

it('should skip a disabled item that mounts after the first render', async () => {
  const Component = () => {
    const [value, setValue] = React.useState([]);
    const [allValues, setAllValues] = React.useState(['terminator', 'predator', 'soundofmusic']);

    return (
      <CheckboxGroup name="movies" value={value} onChange={setValue}>
        <CheckboxGroup.All label="All" values={allValues} />
        {allValues.map((item) => (
          <CheckboxGroup.Item key={item} label={item} value={item} disabled={item === 'batman'} />
        ))}
        <button data-testid="button" onClick={() => setAllValues((prev) => [...prev, 'batman'])}>
          Change All
        </button>
      </CheckboxGroup>
    );
  };

  render(<Component />);

  await user.click(screen.getByTestId('button'));
  const items = screen.queryAllByTestId('checkbox');
  await user.click(within(items[0]).getByTestId('checkbox-input'));
  expect(items[1]).toBeChecked();
  expect(items[2]).toBeChecked();
  expect(items[3]).toBeChecked();
  expect(items[4]).not.toBeChecked();
});

it('should enable checkbox group all when an enabled value joins its disabled values', async () => {
  const Component = () => {
    const [value, setValue] = React.useState([]);
    const [allValues, setAllValues] = React.useState(['terminator', 'predator']);

    return (
      <CheckboxGroup name="movies" value={value} onChange={setValue}>
        <CheckboxGroup.All label="All" dts="target" values={allValues} />
        {allValues.map((item) => (
          <CheckboxGroup.Item key={item} label={item} value={item} dts={item} disabled={item !== 'batman'} />
        ))}
        <button data-testid="button" onClick={() => setAllValues((prev) => [...prev, 'batman'])}>
          Change All
        </button>
      </CheckboxGroup>
    );
  };

  render(<Component />);
  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  expect(checkbox).toBeDisabled();

  await user.click(screen.getByTestId('button'));
  expect(checkbox).toBeEnabled();

  await user.click(checkbox);
  expect(screen.getByDts('target')).toBeChecked();
  expect(screen.getByDts('terminator')).not.toBeChecked();
  expect(screen.getByDts('predator')).not.toBeChecked();
  expect(screen.getByDts('batman')).toBeChecked();
});

it('should update checkbox group all state when items are disabled and re-enabled', async () => {
  const Component = () => {
    const [value, setValue] = React.useState([]);
    const [disabled, setDisabled] = React.useState(true);
    const allValues = ['terminator', 'predator', 'soundofmusic'];

    return (
      <div>
        <button data-testid="toggle-disabled" onClick={() => setDisabled((prev) => !prev)}>
          Toggle disabled
        </button>
        <CheckboxGroup name="movies" value={value} onChange={setValue}>
          <CheckboxGroup.All label="All" dts="target" values={allValues} />
          {allValues.map((item) => (
            <CheckboxGroup.Item key={item} label={item} value={item} disabled={disabled} />
          ))}
        </CheckboxGroup>
      </div>
    );
  };

  render(<Component />);
  const allCheckbox = screen.getByDts('target');
  const checkbox = within(allCheckbox).getByTestId('checkbox-input');
  const items = screen.queryAllByTestId('checkbox');

  expect(checkbox).toBeDisabled();
  expect(allCheckbox).not.toBePartiallyChecked();

  await user.click(screen.getByTestId('toggle-disabled'));
  expect(checkbox).toBeEnabled();

  await user.click(checkbox);
  expect(checkbox).toBeChecked();
  expect(items[1]).toBeChecked();
  expect(items[2]).toBeChecked();
  expect(items[3]).toBeChecked();

  await user.click(screen.getByTestId('toggle-disabled'));
  expect(checkbox).toBeDisabled();
  expect(checkbox).toBeChecked();

  await user.click(screen.getByTestId('toggle-disabled'));
  expect(checkbox).toBeEnabled();
  expect(checkbox).toBeChecked();
});

it('should skip disabled items in a nested checkbox group when checking and unchecking all', async () => {
  const onChange = jest.fn();
  const { rerender } = render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup>
        <CheckboxGroup.Item label="Predator" value="predator" disabled />
        <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
      </CheckboxGroup>
    </CheckboxGroup>
  );

  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(['terminator', 'soundofmusic'], 'movies');

  rerender(
    <CheckboxGroup name="movies" value={['predator', 'terminator', 'soundofmusic']} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator', 'soundofmusic']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup>
        <CheckboxGroup.Item label="Predator" value="predator" disabled />
        <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
      </CheckboxGroup>
    </CheckboxGroup>
  );

  await user.click(checkbox);
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(onChange).toHaveBeenLastCalledWith(['predator'], 'movies');
});

it('should skip disabled items for a checkbox group all inside a nested checkbox group', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup>
        <CheckboxGroup.All label="All" dts="target" values={['predator', 'soundofmusic']} />
        <CheckboxGroup.Item label="Predator" value="predator" disabled />
        <CheckboxGroup.Item label="The Sound of Music" value="soundofmusic" />
      </CheckboxGroup>
    </CheckboxGroup>
  );

  await user.click(within(screen.getByDts('target')).getByTestId('checkbox-input'));
  expect(onChange).toHaveBeenCalledWith(['soundofmusic'], 'movies');
});

it('should follow a disabled item when its value changes', async () => {
  const onChange = jest.fn();
  const renderGroup = (itemValue) => (
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} />
      <CheckboxGroup.Item label="Movie" value={itemValue} disabled />
    </CheckboxGroup>
  );
  const { rerender } = render(renderGroup('terminator'));
  rerender(renderGroup('predator'));

  await user.click(within(screen.getByDts('target')).getByTestId('checkbox-input'));
  expect(onChange).toHaveBeenCalledWith(['terminator'], 'movies');
});

it('should keep checkbox group all disabled when it is disabled by the consumer', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} disabled />
      <CheckboxGroup.Item label="The Terminator" value="terminator" />
      <CheckboxGroup.Item label="Predator" value="predator" />
    </CheckboxGroup>
  );
  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  expect(checkbox).toBeDisabled();

  await user.click(checkbox);
  expect(onChange).not.toHaveBeenCalled();
});

it('should show checkbox group all as checked when every value is disabled and selected', () => {
  render(
    <CheckboxGroup name="movies" value={['terminator', 'predator']} onChange={jest.fn()}>
      <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} />
      <CheckboxGroup.Item label="The Terminator" value="terminator" disabled />
      <CheckboxGroup.Item label="Predator" value="predator" disabled />
    </CheckboxGroup>
  );
  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  expect(checkbox).toBeDisabled();
  expect(checkbox).toBeChecked();
});

it('should disable an unchecked checkbox group all that has no values', async () => {
  const onChange = jest.fn();
  render(
    <CheckboxGroup name="movies" value={[]} onChange={onChange}>
      <CheckboxGroup.All label="All" dts="target" values={[]} />
    </CheckboxGroup>
  );
  const checkbox = within(screen.getByDts('target')).getByTestId('checkbox-input');
  expect(checkbox).toBeDisabled();
  expect(checkbox).not.toBeChecked();
  expect(screen.getByDts('target')).not.toBePartiallyChecked();
});

it.each([
  ['a disabled item', true],
  ['an enabled item', false],
])('should keep a value disabled when %s with the same value unmounts', async (_label, duplicateDisabled) => {
  const onChange = jest.fn();
  const Component = () => {
    const [showDuplicate, setShowDuplicate] = React.useState(true);
    return (
      <div>
        <button data-testid="hide-duplicate" onClick={() => setShowDuplicate(false)}>
          Hide duplicate
        </button>
        <CheckboxGroup name="movies" value={[]} onChange={onChange}>
          <CheckboxGroup.All label="All" dts="target" values={['terminator', 'predator']} />
          <CheckboxGroup.Item label="The Terminator" value="terminator" disabled />
          {showDuplicate && (
            <CheckboxGroup.Item label="Terminator again" value="terminator" disabled={duplicateDisabled} />
          )}
          <CheckboxGroup.Item label="Predator" value="predator" />
        </CheckboxGroup>
      </div>
    );
  };
  render(<Component />);

  await user.click(screen.getByTestId('hide-duplicate'));
  await user.click(within(screen.getByDts('target')).getByTestId('checkbox-input'));

  expect(onChange).toHaveBeenCalledWith(['predator'], 'movies');
});

it('should disable checkbox group all within the render that mounts its disabled items', () => {
  const container = document.createElement('div');
  const root = createRoot(container);

  act(() => {
    flushSync(() =>
      root.render(
        <CheckboxGroup name="movies" value={[]} onChange={jest.fn()}>
          <CheckboxGroup.All label="All" dts="target" values={['terminator']} />
          <CheckboxGroup.Item label="The Terminator" value="terminator" disabled />
        </CheckboxGroup>
      )
    );
    expect(within(container).getAllByTestId('checkbox-input')[0]).toBeDisabled();
  });

  act(() => root.unmount());
});

it('should point the deprecated inline prop to the horizontal orientation', () => {
  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']} inline>
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" />
    </CheckboxGroup>
  );

  expect(invariant).toHaveBeenCalledWith(
    false,
    'CheckboxGroup: the inline prop has been replaced by orientation="horizontal"'
  );
});

it('should not trigger `props.onChange` when a disabled item is toggled via keyboard', async () => {
  render(
    <CheckboxGroup {...props} value={['checkbox-value-1']}>
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" dts="test-1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" dts="test-2" disabled />
    </CheckboxGroup>
  );

  screen.getByDts('test-2').focus();
  await user.keyboard('[Space]');
  expect(props.onChange).not.toHaveBeenCalled();
});

it('should toggle All via keyboard only when it is enabled', async () => {
  const values = ['checkbox-value-1', 'checkbox-value-2'];
  const view = render(
    <CheckboxGroup {...props} value={[]}>
      <CheckboxGroup.All dts="target" values={values} disabled />
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" />
    </CheckboxGroup>
  );

  screen.getByDts('target').focus();
  await user.keyboard('[Space][Enter]');
  expect(props.onChange).not.toHaveBeenCalled();

  view.rerender(
    <CheckboxGroup {...props} value={[]}>
      <CheckboxGroup.All dts="target" values={values} />
      <CheckboxGroup.Item value="checkbox-value-1" label="Checkbox 1" />
      <CheckboxGroup.Item value="checkbox-value-2" label="Checkbox 2" />
    </CheckboxGroup>
  );

  screen.getByDts('target').focus();
  await user.keyboard('[Space]');
  expect(props.onChange).toHaveBeenCalledWith(values, 'checkbox-group-name');
});
