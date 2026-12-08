import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedFilePicker from './index';

const FilePicker: PropTypesComponent<typeof UntypedFilePicker> = UntypedFilePicker;

const meta = {
  title: 'Pending Review/FilePicker',
  component: FilePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof FilePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onSelect: () => {},
  },
};

const ControlledFilePickerDemo = (props) => {
  const [value, setValue] = React.useState('report.pdf');

  return <FilePicker {...props} value={value} onChange={setValue} />;
};

export const Controlled: Story = {
  args: {
    onSelect: () => {},
  },
  render: (args) => <ControlledFilePickerDemo {...args} />,
};

export const ClickableFileName: Story = {
  args: {
    onSelect: () => {},
    onClick: () => alert('file name clicked'),
  },
  render: (args) => <ControlledFilePickerDemo {...args} />,
};
