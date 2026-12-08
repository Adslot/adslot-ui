import _ from 'lodash';
import React from 'react';
import { render, screen, user } from 'testing';
import Tabs from '.';
import Tab from '../Tab';

it('should render with props', async () => {
  render(
    <Tabs defaultActiveKey="last" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second" disabled>
        Tab2
      </Tab>
    </Tabs>
  );

  expect(screen.getAllByTestId('tablist-a-tag')).toHaveLength(2);
  expect(screen.getAllByTestId('tablist-a-tag')[0]).not.toHaveStyle('pointer-events: none;');
  expect(screen.getAllByTestId('tablist-a-tag')[1]).toHaveStyle('pointer-events: none;');

  expect(screen.getAllByTestId('tablist-item')[0]).not.toHaveClass('disabled');
  expect(screen.getAllByTestId('tablist-item')[1]).toHaveClass('disabled');
  expect(screen.getAllByTestId('tablist-item')[0]).not.toHaveClass('active');
  expect(screen.getAllByTestId('tablist-item')[1]).toHaveClass('active');

  expect(screen.getAllByTestId('tab-wrapper')).toHaveLength(2);

  await user.click(screen.getAllByTestId('tablist-a-tag')[0]);

  expect(screen.getAllByTestId('tablist-a-tag')[0]).toHaveAttribute('aria-selected', 'true');
  expect(screen.getAllByTestId('tablist-a-tag')[1]).toHaveAttribute('aria-selected', 'false');
});

it('should work as controlled', async () => {
  const onTabSelect = jest.fn();
  render(
    <Tabs activeKey="first" onSelect={onTabSelect} id="test">
      <Tab eventKey="first" title="Fist">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );
  expect(screen.getAllByTestId('tablist-a-tag')).toHaveLength(2);
  await user.click(screen.getAllByTestId('tablist-a-tag')[1]);

  expect(onTabSelect).toHaveBeenCalledTimes(1);
  expect(onTabSelect).toHaveBeenCalledWith('last');
});

it('should switch tabs given a `defaultActiveKey`', async () => {
  render(
    <Tabs defaultActiveKey="first" onSelect={jest.fn()} id="test">
      <Tab eventKey="first" title="Fist">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  expect(screen.getAllByTestId('tablist-item')[0]).toHaveClass('active');
  expect(screen.getAllByTestId('tablist-item')[1]).not.toHaveClass('active');
  expect(screen.getAllByTestId('tablist-a-tag')).toHaveLength(2);

  await user.click(screen.getAllByTestId('tablist-a-tag')[1]);

  expect(screen.getAllByTestId('tablist-item')[0]).not.toHaveClass('active');
  expect(screen.getAllByTestId('tablist-item')[1]).toHaveClass('active');

  await user.click(screen.getAllByTestId('tablist-a-tag')[1]);
  expect(screen.getAllByTestId('tablist-item')[0]).not.toHaveClass('active');
  expect(screen.getAllByTestId('tablist-item')[1]).toHaveClass('active');
});

it('should render the active tab as the only tab stop and link tabs to their panels', () => {
  render(
    <Tabs defaultActiveKey="first" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  const [firstTab, secondTab] = screen.getAllByTestId('tablist-a-tag');
  expect(firstTab).toHaveAttribute('tabindex', '0');
  expect(secondTab).toHaveAttribute('tabindex', '-1');
  expect(firstTab).toHaveAttribute('aria-controls', 'test-panel-first');
  expect(secondTab).toHaveAttribute('aria-controls', 'test-panel-last');

  const [firstPanel, secondPanel] = screen.getAllByTestId('tab-wrapper');
  expect(firstPanel).toHaveAttribute('id', 'test-panel-first');
  expect(secondPanel).toHaveAttribute('id', 'test-panel-last');
  expect(firstPanel).toHaveAttribute('aria-labelledby', firstTab.id);
  expect(secondPanel).toHaveAttribute('aria-labelledby', secondTab.id);
  expect(firstPanel).toHaveAccessibleName('First');
});

it('should link tabs to their panels when event keys contain spaces', () => {
  render(
    <Tabs defaultActiveKey="billing details" id="test">
      <Tab eventKey="billing details" title="Billing">
        Billing panel
      </Tab>
      <Tab eventKey="billing-details" title="Other">
        Other panel
      </Tab>
    </Tabs>
  );

  const [billingTab, otherTab] = screen.getAllByTestId('tablist-a-tag');
  const [billingPanel, otherPanel] = screen.getAllByTestId('tab-wrapper');
  expect(billingTab).toHaveAttribute('aria-controls', billingPanel.id);
  expect(billingPanel).toHaveAccessibleName('Billing');
  expect(otherTab).toHaveAttribute('aria-controls', otherPanel.id);
  expect(billingPanel.id).not.toBe(otherPanel.id);
  expect(billingPanel.id).not.toMatch(/\s/);
});

it('should move focus with arrow keys without selecting, and select with Enter', async () => {
  const onTabSelect = jest.fn();
  render(
    <Tabs activeKey="first" onSelect={onTabSelect} id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  const [firstTab, secondTab] = screen.getAllByTestId('tablist-a-tag');
  await user.tab();
  expect(firstTab).toHaveFocus();

  await user.keyboard('[ArrowRight]');
  expect(secondTab).toHaveFocus();
  expect(onTabSelect).not.toHaveBeenCalled();

  await user.keyboard('[ArrowLeft]');
  expect(firstTab).toHaveFocus();
  expect(onTabSelect).not.toHaveBeenCalled();

  await user.keyboard('[ArrowRight][Enter]');
  expect(onTabSelect).toHaveBeenCalledTimes(1);
  expect(onTabSelect).toHaveBeenCalledWith('last');
});

it('should select a tab with Space after moving focus with arrow keys', async () => {
  render(
    <Tabs defaultActiveKey="first" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  await user.tab();
  expect(screen.getAllByTestId('tablist-a-tag')[0]).toHaveFocus();

  await user.keyboard('[ArrowRight][Space]');

  expect(screen.getAllByTestId('tablist-a-tag')[1]).toHaveAttribute('aria-selected', 'true');
  expect(screen.getAllByTestId('tablist-item')[1]).toHaveClass('active');
});

it('should skip disabled tabs when moving focus with arrow keys', async () => {
  render(
    <Tabs defaultActiveKey="first" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="middle" title="Middle" disabled>
        Tab2
      </Tab>
      <Tab eventKey="last" title="Last">
        Tab3
      </Tab>
    </Tabs>
  );

  const tabs = screen.getAllByTestId('tablist-a-tag');
  expect(tabs[1]).toHaveAttribute('aria-disabled', 'true');

  await user.tab();
  expect(tabs[0]).toHaveFocus();

  await user.keyboard('[ArrowRight]');
  expect(tabs[2]).toHaveFocus();

  tabs[1].focus();
  await user.keyboard('[Enter]');
  expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
  expect(screen.getAllByTestId('tablist-item')[1]).not.toHaveClass('active');
});

it('should make the first tab reachable with the keyboard when no tab is active', async () => {
  render(
    <Tabs id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  const [firstTab, secondTab] = screen.getAllByTestId('tablist-a-tag');
  expect(firstTab).toHaveAttribute('tabindex', '0');
  expect(secondTab).toHaveAttribute('tabindex', '-1');

  await user.tab();
  expect(firstTab).toHaveFocus();
});

it('should give the first non-disabled tab the tab stop when no tab is active', () => {
  render(
    <Tabs id="test">
      <Tab eventKey="first" title="First" disabled>
        Tab1
      </Tab>
      <Tab eventKey="second" title="Second">
        Tab2
      </Tab>
      <Tab eventKey="last" title="Third">
        Tab3
      </Tab>
    </Tabs>
  );

  const tabs = screen.getAllByTestId('tablist-a-tag');
  expect(_.map(tabs, (tab) => tab.getAttribute('tabindex'))).toEqual(['-1', '0', '-1']);
});

it('should make the first tab reachable when the activeKey matches no tab', async () => {
  render(
    <Tabs id="test" activeKey="missing" onSelect={jest.fn()}>
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  await user.tab();
  expect(screen.getAllByTestId('tablist-a-tag')[0]).toHaveFocus();
});

it('should keep only the active tab as the tab stop when a tab is active', () => {
  render(
    <Tabs defaultActiveKey="last" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  const tabs = screen.getAllByTestId('tablist-a-tag');
  expect(_.map(tabs, (tab) => tab.getAttribute('tabindex'))).toEqual(['-1', '0']);
});

it('should not crash when child returns null', () => {
  render(
    <Tabs defaultActiveKey="first" id="test">
      <Tab eventKey="first" title="Fist">
        Tab1
      </Tab>
      {null}
    </Tabs>
  );
  expect(screen.getByTestId('tablist-wrapper')).toBeInTheDocument();
});

it('should log error if child of <Tabs /> is not <Tab />', () => {
  jest.spyOn(console, 'error').mockReturnValue();
  render(
    <Tabs id="error">
      <div />
    </Tabs>
  );

  expect(console.error).toHaveBeenCalledTimes(1);
  expect(console.error).toHaveBeenCalledWith('<Tabs /> children must be instances of <Tab />');
});

it('should expose the active panel to assistive technology', () => {
  render(
    <Tabs defaultActiveKey="first" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Tab1');
  expect(screen.getAllByTestId('tab-wrapper')[0]).not.toHaveAttribute('aria-hidden', 'true');
  expect(screen.getAllByTestId('tab-wrapper')[1]).toHaveAttribute('aria-hidden', 'true');
});

it('should move aria-hidden when switching tabs', async () => {
  render(
    <Tabs defaultActiveKey="first" id="test">
      <Tab eventKey="first" title="First">
        Tab1
      </Tab>
      <Tab eventKey="last" title="Second">
        Tab2
      </Tab>
    </Tabs>
  );

  await user.click(screen.getAllByTestId('tablist-a-tag')[1]);

  expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Tab2');
  expect(screen.getAllByTestId('tab-wrapper')[0]).toHaveAttribute('aria-hidden', 'true');
  expect(screen.getAllByTestId('tab-wrapper')[1]).not.toHaveAttribute('aria-hidden', 'true');
});
