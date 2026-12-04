import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import Stepper from './index';

const meta = {
  title: 'Pending Review/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
  { id: 1, label: 'Overview' },
  { id: 2, label: 'Targeting' },
  { id: 3, label: 'Measure' },
  { id: 4, label: 'Review' },
];

const InteractiveStepper = () => {
  const [activeStep, setActiveStep] = React.useState(2);
  return (
    <Stepper>
      {steps.map((step, index) => (
        <Stepper.Step
          key={step.id}
          id={step.id}
          label={step.label}
          isActive={step.id === activeStep}
          isCompleted={step.id < activeStep}
          disabled={index === steps.length - 1}
          onClick={setActiveStep}
        />
      ))}
    </Stepper>
  );
};

export const Default: Story = {
  render: () => <InteractiveStepper />,
};
