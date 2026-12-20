import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';

import { DlButton } from './button';

// `meta` = settings shared by every story of this file.
// No `title`: Storybook builds it from the file path.
const meta = preview.meta({
  component: DlButton,
  // autodocs = auto-generated "Docs" page from the inputs and their comments
  tags: ['autodocs'],
  argTypes: {
    // Show these inputs as dropdowns in the Controls panel
    variant: { control: 'select', options: ['primary', 'secondary', 'danger', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    // `label` is NOT an input of the component; it's only used by the story
    // template below to fill <ng-content>.
    label: { control: 'text' },
  },
  // Default values for every story (each story can override them)
  args: {
    label: 'Save changes',
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    fullWidth: false,
    // fn() = a spy: records clicks, shown in the "Actions" panel
    onClick: fn(),
  },
  // DlButton is an ATTRIBUTE component (button[dl-button]), so we write the
  // HTML ourselves. `props: args` makes every arg available in the template.
  render: (args) => ({
    props: args,
    template: `
      <button
        dl-button
        [variant]="variant"
        [size]="size"
        [loading]="loading"
        [disabled]="disabled"
        [fullWidth]="fullWidth"
        (click)="onClick($event)"
      >
        {{ label }}
      </button>
    `,
  }),
});

// ---------------------------------------------------------------------------
// Variants
// ---------------------------------------------------------------------------

export const Primary = meta.story({
  // `play` = an automated test that runs in the browser after rendering.
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save changes' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const Secondary = meta.story({
  args: { variant: 'secondary', label: 'Cancel' },
});

export const Danger = meta.story({
  args: { variant: 'danger', label: 'Delete project' },
});

export const Ghost = meta.story({
  args: { variant: 'ghost', label: 'Learn more' },
});

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Small = meta.story({
  args: { size: 'sm', label: 'Edit' },
});

export const Large = meta.story({
  args: { size: 'lg', label: 'Get started' },
});

export const FullWidth = meta.story({
  args: { fullWidth: true, label: 'Sign in' },
});

// ---------------------------------------------------------------------------
// States
// ---------------------------------------------------------------------------

export const Loading = meta.story({
  args: { loading: true, label: 'Saving...' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Saving...' });
    // While loading, the button is disabled and marked busy for screen readers
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  },
});

export const Disabled = meta.story({
  args: { disabled: true, label: 'Save changes' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});
