import { AsyncPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { DlInput } from './input';

const meta = preview.meta({
  component: DlInput,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'] },
  },
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
    hint: '',
    error: '',
  },
  parameters: {
    // Show ONLY the real inputs. Without this, Storybook also lists internal
    // properties/methods (value, isDisabled, writeValue...) that do nothing when edited.
    controls: { include: ['label', 'type', 'placeholder', 'hint', 'error'] },
  },
  // The form stories need Angular's ReactiveFormsModule ([formControl])
  // and AsyncPipe (to show the live form value).
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, AsyncPipe] })],
});

// ---------------------------------------------------------------------------
// Visual states
// ---------------------------------------------------------------------------

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    // Find the input by its LABEL (proves label and input are connected)
    const field = canvas.getByLabelText('Email');
    await userEvent.type(field, 'dev@debugger.life');
    await expect(field).toHaveValue('dev@debugger.life');
  },
});

export const WithHint = meta.story({
  args: { hint: 'We will never share your email.' },
  play: async ({ canvas }) => {
    // aria-describedby links the hint to the input, so screen readers read it too
    await expect(canvas.getByLabelText('Email')).toHaveAccessibleDescription('We will never share your email.');
  },
});

export const WithError = meta.story({
  args: { error: 'Please enter a valid email address.' },
  play: async ({ canvas }) => {
    const field = canvas.getByLabelText('Email');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription('Please enter a valid email address.');
  },
});

export const Password = meta.story({
  args: { label: 'Password', type: 'password', placeholder: '••••••••' },
});

// ---------------------------------------------------------------------------
// With Angular Reactive Forms (this is what ControlValueAccessor makes possible)
// ---------------------------------------------------------------------------

/** Typing in dl-input updates the FormControl value (shown live below the input). */
export const WithReactiveForm = meta.story({
  render: (args) => ({
    props: { ...args, control: new FormControl('') },
    template: `
      <dl-input [label]="label" [type]="type" [placeholder]="placeholder" [formControl]="control" />
      <p>Form value: "{{ (control.valueChanges | async) ?? '' }}"</p>
    `,
  }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'hi');
    // COMPONENT → FORM: the FormControl received the typed text
    await expect(canvas.getByText('Form value: "hi"')).toBeVisible();
  },
});

/** The FORM sets the starting value (writeValue). */
export const WithInitialValue = meta.story({
  render: (args) => ({
    props: { ...args, control: new FormControl('ada@lovelace.dev') },
    template: `<dl-input [label]="label" [type]="type" [formControl]="control" />`,
  }),
  play: async ({ canvas }) => {
    // FORM → COMPONENT: the value came from new FormControl('ada@lovelace.dev')
    await expect(canvas.getByLabelText('Email')).toHaveValue('ada@lovelace.dev');
  },
});

/** The FORM disables the input (setDisabledState). */
export const DisabledByForm = meta.story({
  render: (args) => ({
    props: { ...args, control: new FormControl({ value: 'locked@example.com', disabled: true }) },
    template: `<dl-input [label]="label" [type]="type" [formControl]="control" />`,
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Email')).toBeDisabled();
  },
});

/** Real-world example: show an error only after the user leaves the field (touched) and it is invalid. */
export const WithValidation = meta.story({
  render: (args) => ({
    props: { ...args, control: new FormControl('', [Validators.required, Validators.email]) },
    template: `
      <dl-input
        [label]="label"
        [type]="type"
        [placeholder]="placeholder"
        [formControl]="control"
        [error]="control.touched && control.invalid ? 'Please enter a valid email address.' : ''"
      />
    `,
  }),
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText('Email');
    await userEvent.type(field, 'not-an-email');
    await userEvent.tab(); // leave the field → onTouched() → control.touched = true
    await expect(await canvas.findByText('Please enter a valid email address.')).toBeVisible();
  },
});
