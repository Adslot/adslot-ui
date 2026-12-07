import type { ForwardRefExoticComponent, MouseEventHandler, ReactNode, RefAttributes } from 'react';

interface ActionPanelProps {
  title: ReactNode;
  size?: 'small' | 'medium' | 'large';
  onClose: MouseEventHandler<HTMLButtonElement>;
  isModal?: boolean;
  children: ReactNode;
  actionButton?: ReactNode;
  cancelButton?: ReactNode;
  visuallyHidden?: boolean;
  className?: string;
  dts?: string;
}

declare const ActionPanel: ForwardRefExoticComponent<ActionPanelProps & RefAttributes<HTMLDivElement>>;

export default ActionPanel;
