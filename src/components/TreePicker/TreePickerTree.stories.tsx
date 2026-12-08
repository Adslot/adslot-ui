// this is hidden from sidebar
import type { Meta } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';
import UntypedComponent from './TreePickerTree';

const Component: PropTypesComponent<typeof UntypedComponent> = UntypedComponent;

const meta = {
  title: 'Components/TreePickerTree',
  component: Component,
} satisfies Meta<typeof Component>;

export default meta;

export const TreePickerTree = {};
