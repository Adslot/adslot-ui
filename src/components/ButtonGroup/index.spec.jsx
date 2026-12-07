import React from 'react';
import { render, screen } from 'testing';
import ButtonGroup from './';
import Button from '../Button';
import DropdownMenu from '../DropdownMenu';

it('should render Button Group', () => {
  render(
    <ButtonGroup>
      <Button>Test1</Button>
      <Button>Test2</Button>
    </ButtonGroup>
  );
  expect(screen.getByTestId('button-group-wrapper')).toBeInTheDocument();
});

it('should override child Button style', () => {
  render(
    <ButtonGroup color="success" variant="borderless">
      <Button color="primary">Test1</Button>
      <Button variant="inverse">Test2</Button>
    </ButtonGroup>
  );
  expect(screen.queryAllByTestId('button-wrapper')[0]).toHaveClass('aui-borderless aui-success');
  expect(screen.queryAllByTestId('button-wrapper')[1]).toHaveClass('aui-borderless aui-success');
});

it('should disable child buttons', () => {
  render(
    <ButtonGroup disabled>
      <Button color="primary">Test1</Button>
      <Button variant="inverse">Test2</Button>
    </ButtonGroup>
  );
  expect(screen.queryAllByTestId('button-wrapper')[0]).toBeDisabled();
  expect(screen.queryAllByTestId('button-wrapper')[1]).toBeDisabled();
});

it('should inject props to Button at any nested level', () => {
  render(
    <ButtonGroup disabled size="large">
      <div>
        <div>foo</div>
        <Button color="primary">Test1</Button>
      </div>
    </ButtonGroup>
  );
  expect(screen.getByTestId('button-wrapper')).toBeDisabled();
  expect(screen.getByTestId('button-wrapper')).toHaveClass('aui-large');
});

it('should not inject props into a consumer component named Button', () => {
  const ConsumerButton = (props) => <button type="button" {...props} />;
  Object.defineProperty(ConsumerButton, 'name', { value: 'Button' });
  render(
    <ButtonGroup disabled>
      <ConsumerButton>Test</ConsumerButton>
    </ButtonGroup>
  );
  expect(screen.getByRole('button')).toBeEnabled();
});

it('should inject props into a DropdownMenu trigger', () => {
  render(
    <ButtonGroup color="success" size="large" disabled>
      <Button>Approve</Button>
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label="More actions" />
        <DropdownMenu.Content>
          <DropdownMenu.Item>Option</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </ButtonGroup>
  );
  expect(screen.getByRole('button', { name: 'More actions' })).toHaveClass('aui-success aui-large');
  expect(screen.getByRole('button', { name: 'More actions' })).toBeDisabled();
});

it('should not crash when child is null', () => {
  render(
    <ButtonGroup disabled>
      <div />
      {null}
    </ButtonGroup>
  );
  expect(screen.getByTestId('button-group-wrapper')).toBeInTheDocument();
});
