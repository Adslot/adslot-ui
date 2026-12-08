import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, RefAttributes } from 'react';

interface TextInputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'defaultValue' | 'value'> {
  defaultValue?: string | number;
  value?: string | number;
  clickToInsert?: boolean;
  variant?: 'default' | 'line';
  isLoading?: boolean;
  dts?: string;
}

declare const TextInput: ForwardRefExoticComponent<TextInputProps & RefAttributes<HTMLInputElement>>;

export default TextInput;
