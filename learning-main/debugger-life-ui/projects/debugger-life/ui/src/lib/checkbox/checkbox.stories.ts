import { AsyncPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { DlCheckbox } from './checkbox';

const meta = preview.meta({
  component: DlCheckbox,
  tags: ['autodocs'],
  argTypes: {
    // None of these are inputs of DlCheckbox. They are STORY-ONLY settings:
    // - label                       fills <ng-content>
    // - startChecked / startDisabled are used to BUILD the FormControl in `render` below
    // Their names must NOT match anything inside the component (e.g. its `checked`
    // signal): Storybook copies args onto the component by name and would overwrite it.
    label: { control: 'text' },
    startChecked: { control: 'boolean', description: 'Starting value of the FormControl' },
    startDisabled: { control: 'boolean', description: 'FormControl created disabled' },
  },
  args: {
    label: 'Remember me',
    startChecked: false,
    startDisabled: false,
  },
  parameters: {
    // Show ONLY these in the Controls panel. Without this, Storybook also lists the
    // component's internal properties/methods (checked, isDisabled, writeValue...),
    // which are not inputs, so editing them does nothing.
    controls: { include: ['label', 'startChecked', 'startDisabled'] },
  },
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, AsyncPipe] })],
  // Default template: checkbox connected to a FormControl, with its value shown below.
  // The FormControl is built from the `startChecked` and `startDisabled` controls, so
  // changing them in the Controls panel re-renders the story with a new FormControl.
  render: (args) => ({
    props: {
      ...args,
      control: new FormControl({ value: args.startChecked, disabled: args.startDisabled }),
    },
    template: `
      <dl-checkbox [formControl]="control">{{ label }}</dl-checkbox>
      <p>Form value: {{ (control.valueChanges | async) ?? startChecked }}</p>
    `,
  }),
});

/** Click → checked, and the FormControl gets `true` (onChange). */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Remember me' });
    await expect(checkbox).not.toBeChecked();

    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await expect(canvas.getByText('Form value: true')).toBeVisible();
  },
});

/** Clicking the TEXT also toggles it (because everything is inside a <label>). */
export const ClickOnLabel = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Remember me'));
    await expect(canvas.getByRole('checkbox', { name: 'Remember me' })).toBeChecked();
  },
});

/** The FORM sets the starting value to true (writeValue). */
export const Checked = meta.story({
  args: { startChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Remember me' })).toBeChecked();
  },
});

/** The FORM disables it (setDisabledState). */
export const Disabled = meta.story({
  args: { startChecked: true, startDisabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Remember me' })).toBeDisabled();
  },
});

/** Keyboard: Tab to focus, Space to toggle (works because the real checkbox is still there). */
export const Keyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard(' ');
    await expect(canvas.getByRole('checkbox', { name: 'Remember me' })).toBeChecked();
  },
});

/** Real-world: "accept terms" must be checked before the button is enabled. */
export const RequiredTerms = meta.story({
  args: { label: 'I accept the terms and conditions' },
  render: (args) => ({
    // Validators.requiredTrue = the value must be TRUE to be valid
    props: { ...args, control: new FormControl(false, Validators.requiredTrue) },
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
        <dl-checkbox [formControl]="control">{{ label }}</dl-checkbox>
        <p>Form is {{ (control.statusChanges | async) ?? 'INVALID' }}</p>
      </div>
    `,
  }),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Form is INVALID')).toBeVisible();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'I accept the terms and conditions' }));
    await expect(canvas.getByText('Form is VALID')).toBeVisible();
  },
});
