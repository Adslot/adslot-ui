import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react';

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'solid' | 'borderless' | 'inverse' | 'link';
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  size?: 'medium' | 'large';
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  round?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  children?: ReactNode;
  className?: string;
  dts?: string;
  /** @deprecated Please use the `color` prop instead. */
  theme?: string;
  /** @deprecated Please use `variant="inverse"` instead. */
  inverse?: boolean;
}

export declare const buttonSharedClasses: (options: {
  size?: string;
  inverse?: boolean;
  variant?: string;
  fullWidth?: boolean;
  round?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
  disabled?: boolean;
  color?: string;
}) => Record<string, unknown>;

export declare const colors: string[];
export declare const variants: string[];
export declare const sizes: string[];
export declare const positions: string[];

declare const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;

export default Button;
