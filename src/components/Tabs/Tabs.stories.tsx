import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PropTypesComponent } from '../../prop-types/PropTypesComponent';

import UntypedTabs from './index';
import Tab from '../Tab';
import UntypedSvgSymbol from '../SvgSymbol';
import UntypedEmpty from '../Empty';

const Tabs: PropTypesComponent<typeof UntypedTabs> = UntypedTabs;
const SvgSymbol: PropTypesComponent<typeof UntypedSvgSymbol> = UntypedSvgSymbol;
const Empty: PropTypesComponent<typeof UntypedEmpty> = UntypedEmpty;

const meta = {
  title: 'Pending Review/Tabs',
  component: Tabs,
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

const Render = (args) => {
  const [activeTab, setActiveTab] = React.useState('Audience');
  const switchTab = (tabKey) => setActiveTab(tabKey);

  return <Tabs {...args} activeKey={activeTab} onSelect={switchTab} />;
};
export const Default: Story = {
  render: Render,
  args: {
    id: 'audience-tab',
    children: [
      <Tab
        key="Audience"
        eventKey="Audience"
        title={
          <span className="flexible-wrapper-inline">
            <SvgSymbol href="svg-symbols.svg#list" />
            Audience
          </span>
        }
      >
        <Empty collection={[]} text="No audience details." />
      </Tab>,
      <Tab
        key="Billing"
        eventKey="Billing"
        title={
          <span className="flexible-wrapper-inline">
            <SvgSymbol href="svg-symbols.svg#calendar" />
            Billing
          </span>
        }
      >
        <Empty collection={[]} text="No billing information." />
      </Tab>,
    ],
  },
};
