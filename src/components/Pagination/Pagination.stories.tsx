import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Pagination from './index';

const meta = {
  title: 'Pending Review/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  argTypes: {
    siblingCount: { control: { type: 'number', min: 0 } },
    separator: { control: 'text' },
    onSelect: { control: false },
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

const PaginationDemo = (props) => {
  const [activePage, setActivePage] = React.useState(props.activePage);

  return <Pagination {...props} activePage={activePage} onSelect={setActivePage} />;
};

export const Default: Story = {
  args: {
    activePage: 1,
    pageCount: 10,
    siblingCount: 1,
    separator: '...',
    next: true,
    prev: true,
    onSelect: () => {},
  },
  render: (args) => <PaginationDemo key={args.activePage} {...args} />,
};
