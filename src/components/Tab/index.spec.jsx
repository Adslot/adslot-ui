import React from 'react';
import { render, screen } from 'testing';
import Tab from '.';

it('should render with props not show Tab', () => {
  render(
    <Tab eventKey="first" show={false} title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveClass('tab-pane fade');
});

it('should render with props and show Tab', () => {
  render(
    <Tab eventKey="first" show title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveClass('tab-pane fade active in');
});

it('should be hidden from screen readers when not shown', () => {
  render(
    <Tab eventKey="first" show={false} title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveAttribute('aria-hidden', 'true');
});

it('should be exposed to screen readers when shown', () => {
  render(
    <Tab eventKey="first" show title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveAttribute('aria-hidden', 'false');
});
