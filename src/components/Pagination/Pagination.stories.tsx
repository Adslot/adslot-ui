import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedPagination from './index';

const Pagination: PropTypesComponent<typeof UntypedPagination> = UntypedPagination;

const meta = {
  title: 'Pending Review/Pagination',
  component: Pagination,
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    pageCount: 10,
    next: true,
    prev: true,
    onSelect: () => {},
  },
};
