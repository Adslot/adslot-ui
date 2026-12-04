import React from 'react';
import _ from 'lodash';
import { render, screen, user } from 'testing';
import Stepper from '.';

it('should render an ordered list with a numbered item per step', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" />
      <Stepper.Step id="targeting" />
      <Stepper.Step id="measure" />
    </Stepper>
  );

  expect(screen.getByTestId('stepper-component')).toBe(screen.getByRole('list'));
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  expect(_.map(screen.getAllByClass('aui--step-item'), 'textContent')).toEqual(['1', '2', '3']);
});

it('should render custom children in place of the number', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" onClick={jest.fn()}>
        <span data-testid="custom-step-content">A</span>
      </Stepper.Step>
      <Stepper.Step id="targeting">
        <span data-testid="custom-step-content-static">B</span>
      </Stepper.Step>
      <Stepper.Step id="measure" />
    </Stepper>
  );

  expect(screen.getByTestId('custom-step-content')).toHaveTextContent('A');
  expect(screen.getByTestId('custom-step-content-static')).toHaveTextContent('B');
  expect(_.map(screen.getAllByClass('aui--step-item'), 'textContent')).toEqual(['A', 'B', '3']);
});

it('should render the label only when provided', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" label="Overview" />
      <Stepper.Step id="targeting" />
    </Stepper>
  );

  expect(screen.getByText('Overview')).toHaveClass('aui--step-label');
  expect(screen.queryAllByClass('aui--step-label')).toHaveLength(1);
});

it('should apply active and completed classes and mark only the active step as current', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" isCompleted />
      <Stepper.Step id="targeting" isActive />
      <Stepper.Step id="measure" />
    </Stepper>
  );

  const [completedStep, activeStep, upcomingStep] = screen.getAllByRole('listitem');
  expect(completedStep).toHaveClass('aui--step completed');
  expect(completedStep).not.toHaveAttribute('aria-current');
  expect(activeStep).toHaveClass('aui--step active');
  expect(activeStep).toHaveAttribute('aria-current', 'step');
  expect(upcomingStep).not.toHaveClass('active');
  expect(upcomingStep).not.toHaveClass('completed');
  expect(upcomingStep).not.toHaveAttribute('aria-current');
});

it('should apply className to the container and to a step', () => {
  render(
    <Stepper className="custom-stepper">
      <Stepper.Step id="overview" className="custom-step" />
    </Stepper>
  );

  expect(screen.getByTestId('stepper-component')).toHaveClass('aui--stepper custom-stepper');
  expect(screen.getByRole('listitem')).toHaveClass('aui--step custom-step');
});

it('should call onClick with the step id when a step is clicked', async () => {
  const onClick = jest.fn();
  render(
    <Stepper>
      <Stepper.Step id="overview" onClick={onClick} />
      <Stepper.Step id="targeting" label="Targeting" onClick={onClick} />
    </Stepper>
  );

  await user.click(screen.getByRole('button', { name: '2 Targeting' }));
  expect(onClick).toHaveBeenCalledTimes(1);
  expect(onClick).toHaveBeenCalledWith('targeting');
});

it('should render a disabled step as a disabled button that does not call onClick', async () => {
  const onClick = jest.fn();
  render(
    <Stepper>
      <Stepper.Step id="overview" label="Overview" disabled onClick={onClick} />
    </Stepper>
  );

  const stepButton = screen.getByRole('button', { name: '1 Overview' });
  expect(stepButton).toBeDisabled();
  await user.click(stepButton);
  expect(onClick).not.toHaveBeenCalled();
});

it('should render a non-interactive step without crashing when onClick is not provided', async () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" />
    </Stepper>
  );

  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  await user.click(screen.getByClass('aui--step-item'));
  expect(screen.getByClass('aui--step-item')).toHaveTextContent('1');
});

it('should skip a conditional null child without breaking the numbering', () => {
  const showTargeting = false;
  render(
    <Stepper>
      <Stepper.Step id="overview" />
      {showTargeting && <Stepper.Step id="targeting" />}
      <Stepper.Step id="measure" />
    </Stepper>
  );

  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(_.map(screen.getAllByClass('aui--step-item'), 'textContent')).toEqual(['1', '2']);
});

it('should skip text children without breaking the numbering', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" />
      text
      <Stepper.Step id="measure" />
    </Stepper>
  );

  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(_.map(screen.getAllByClass('aui--step-item'), 'textContent')).toEqual(['1', '2']);
});

it('should number steps by position even when a step is given a stepIndex prop', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" stepIndex={5} />
      <Stepper.Step id="targeting" />
    </Stepper>
  );

  expect(_.map(screen.getAllByClass('aui--step-item'), 'textContent')).toEqual(['1', '2']);
});

it('should name a completed interactive step with its number, label and completion', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" label="Overview" isCompleted onClick={jest.fn()} />
      <Stepper.Step id="targeting" label="Targeting" onClick={jest.fn()} />
    </Stepper>
  );

  expect(screen.getByRole('button', { name: '1 Overview completed' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '2 Targeting' })).toBeInTheDocument();
});

it('should put aria-current on the active button and not on its list item', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" label="Overview" onClick={jest.fn()} />
      <Stepper.Step id="targeting" label="Targeting" isActive onClick={jest.fn()} />
    </Stepper>
  );

  expect(screen.getByRole('button', { name: '2 Targeting' })).toHaveAttribute('aria-current', 'step');
  expect(screen.getByRole('button', { name: '1 Overview' })).not.toHaveAttribute('aria-current');
  expect(screen.getAllByRole('listitem')[1]).not.toHaveAttribute('aria-current');
});

it('should put aria-current on the list item of a non-interactive active step', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" isActive />
    </Stepper>
  );

  expect(screen.getByRole('listitem')).toHaveAttribute('aria-current', 'step');
});

it('should render a block label without a nesting error', () => {
  render(
    <Stepper>
      <Stepper.Step id="overview" label={<div>Block label</div>} />
    </Stepper>
  );

  expect(screen.getByText('Block label')).toBeInTheDocument();
});

it('should render only Step children, ignoring fragments and DOM elements', () => {
  const { container } = render(
    <Stepper>
      <Stepper.Step id="overview" />
      <>
        <Stepper.Step id="hidden" />
      </>
      <div data-testid="not-a-step" />
      <Stepper.Step id="measure" />
    </Stepper>
  );

  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(_.map(screen.getAllByClass('aui--step-item'), 'textContent')).toEqual(['1', '2']);
  expect(screen.queryByTestId('not-a-step')).not.toBeInTheDocument();
  expect(container).not.toHaveTextContent('NaN');
});

it('should support data-test-selectors', () => {
  render(
    <Stepper dts="my-stepper">
      <Stepper.Step id="overview" />
    </Stepper>
  );

  expect(screen.getByTestId('stepper-component')).toHaveAttribute('data-test-selector', 'my-stepper');
});
