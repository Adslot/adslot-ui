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
  expect(screen.getByTestId('tab-wrapper')).toHaveAttribute('aria-hidden', 'true');
});

it('should render with an id when passed', () => {
  render(
    <Tab eventKey="first" id="test-panel-first" show title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveAttribute('id', 'test-panel-first');
});

it('should label the panel with aria-labelledby when passed', () => {
  render(
    <Tab eventKey="first" aria-labelledby="test-tab-first" show title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveAttribute('aria-labelledby', 'test-tab-first');
});

it('should render with props and show Tab', () => {
  render(
    <Tab eventKey="first" show title="First">
      hi
    </Tab>
  );

  expect(screen.getByTestId('tab-wrapper')).toHaveClass('tab-pane fade active in');
  expect(screen.getByTestId('tab-wrapper')).toHaveAttribute('aria-hidden', 'false');
});
