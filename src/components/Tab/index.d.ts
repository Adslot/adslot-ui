import type { FunctionComponent, ReactNode } from 'react';

interface TabProps {
  children: ReactNode;
  eventKey: string | number;
  id?: string;
  'aria-labelledby'?: string;
  title: ReactNode;
  tabClassName?: string;
  disabled?: boolean;
  show?: boolean;
}

declare const Tab: FunctionComponent<TabProps>;

export default Tab;
