// this is hidden from sidebar
import type { Meta } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';
import UntypedComponent from './TreePickerNav';

const Component: PropTypesComponent<typeof UntypedComponent> = UntypedComponent;

const meta = {
  title: 'Components/TreePickerNav',
  component: Component,
} satisfies Meta<typeof Component>;

export default meta;

export const TreePickerNav = {};
