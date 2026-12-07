import type { FunctionComponent, ReactNode } from 'react';

interface TabProps {
  children: ReactNode;
  eventKey: string | number;
  title: ReactNode;
  tabClassName?: string;
  disabled?: boolean;
  show?: boolean;
}

declare const Tab: FunctionComponent<TabProps>;

export default Tab;
