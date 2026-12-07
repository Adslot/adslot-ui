import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type ReactSelect from 'react-select';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import TextInput from '../TextInput';
import UntypedFormField from './index';
import UntypedSelect from '../Select';
import UntypedDatePicker from '../DatePicker';
import UntypedFilePicker from '../FilePicker';
import UntypedCheckboxGroup from '../CheckboxGroup';
import UntypedRadioGroup from '../RadioGroup';
import UntypedRadio from '../Radio';

const FormField: PropTypesComponent<typeof UntypedFormField> = UntypedFormField;
const Select: PropTypesComponent<
  typeof UntypedSelect,
  React.ComponentPropsWithoutRef<typeof ReactSelect>
> = UntypedSelect;
const DatePicker: PropTypesComponent<typeof UntypedDatePicker> = UntypedDatePicker;
const FilePicker: PropTypesComponent<typeof UntypedFilePicker> = UntypedFilePicker;
const CheckboxGroup: PropTypesComponent<typeof UntypedCheckboxGroup> = UntypedCheckboxGroup;
const RadioGroup: PropTypesComponent<typeof UntypedRadioGroup> = UntypedRadioGroup;
const Radio: PropTypesComponent<typeof UntypedRadio> = UntypedRadio;

const meta = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  args: { children: <TextInput /> },
  argTypes: {
    children: {
      control: false,
    },
    label: {
      control: {
        type: 'text',
      },
    },
    labelTooltip: {
      control: {
        type: 'text',
      },
    },
    helperText: {
      control: {
        type: 'text',
      },
    },
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

const FormFieldDemo = (props) => {
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [nickname, setNickname] = React.useState('');
  const [genderOption, setGenderOption] = React.useState(null);
  const [gender, setGender] = React.useState('');
  const [dob, setDob] = React.useState(() => new Date());
  const [hobbies, setHobbies] = React.useState([]);
  const [homepage, setHomepage] = React.useState('');
  const [motto, setMotto] = React.useState('');
  const [sports, setSports] = React.useState([]);

  return (
    <>
      <FormField label="First Name" isRequired {...props}>
        <TextInput value={firstName} onChange={(e) => setFirstName(e.currentTarget.value)} />
      </FormField>
      <FormField label="Surname" isRequired {...props}>
        <TextInput value={lastName} onChange={(e) => setLastName(e.currentTarget.value)} />
      </FormField>

      <FormField label="Nick Name" labelTooltip="A nick name" {...props}>
        <TextInput value={nickname} variant="line" onChange={(e) => setNickname(e.currentTarget.value)} />
      </FormField>

      <FormField label="Portrait" {...props}>
        <FilePicker onSelect={() => {}} />
      </FormField>

      <FormField label="Gender" {...props}>
        <Select
          value={genderOption}
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
          ]}
          onChange={setGenderOption}
        />
      </FormField>

      <FormField label="Gender" {...props}>
        <RadioGroup name="gender" value={gender} onChange={setGender}>
          <Radio value="male" label="Male" />
          <Radio value="female" label="Female" />
        </RadioGroup>
      </FormField>

      <FormField label="Date of birth" {...props}>
        <DatePicker key={dob?.getTime()} selected={dob} onChange={setDob} />
      </FormField>

      <FormField label="Hobbies" {...props}>
        <Select
          isMulti
          value={hobbies}
          options={[
            { value: 'sport', label: 'Sport' },
            { value: 'music', label: 'Music' },
            { value: 'game', label: 'Game' },
            { value: 'food', label: 'Food' },
          ]}
          onChange={setHobbies}
        />
      </FormField>

      <FormField label="Home Page" required labelTooltip="A URL for your home page" {...props}>
        <TextInput
          isLoading
          placeholder="https://"
          clickToInsert
          value={homepage}
          onChange={(e) => setHomepage(e.currentTarget.value)}
        />
      </FormField>

      <FormField label="Motto" {...props}>
        <TextInput maxLength={90} value={motto} onChange={(e) => setMotto(e.currentTarget.value)} />
      </FormField>

      <FormField label="Sports" {...props}>
        <CheckboxGroup value={sports} onChange={setSports}>
          <CheckboxGroup.Item value="swimming" label="Swimming" />
          <CheckboxGroup.Item value="soccer" label="Soccer" />
          <CheckboxGroup.Item value="badminton" label="Badminton" />
        </CheckboxGroup>
      </FormField>
    </>
  );
};

export const Default: Story = {
  args: {},
  render: (args) => (
    <form style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 300 }}>
      <FormFieldDemo {...args} />
    </form>
  ),
};

export const SmallForm: Story = {
  args: { size: 'small' },
  render: (args) => (
    <form style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 300 }}>
      <FormFieldDemo {...args} />
    </form>
  ),
};

export const InlineForm: Story = {
  args: { variant: 'inline' },
  render: (args) => (
    <form style={{ display: 'flex', flexDirection: 'column', gap: 24, width: 600 }}>
      <FormFieldDemo {...args} />
    </form>
  ),
};
