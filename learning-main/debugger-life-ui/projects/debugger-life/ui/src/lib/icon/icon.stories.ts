import { moduleMetadata } from '@storybook/angular-vite';
import { expect, fn } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { DlButton } from '../button/button';
import { DlIcon } from './icon';
import { DL_ICONS } from './icons';

const meta = preview.meta({
  component: DlIcon,
  tags: ['autodocs'],
  argTypes: {
    // Dropdown with all built-in icon names
    name: { control: 'select', options: Object.keys(DL_ICONS) },
    size: { control: 'select', options: ['inherit', 'sm', 'md', 'lg'] },
  },
  args: {
    name: 'refresh',
    size: 'lg',
    label: '',
    spin: false,
  },
  // moduleMetadata = what extra components the story templates can use.
  // We need DlButton for the "icon inside a button" stories.
  decorators: [moduleMetadata({ imports: [DlButton] })],
});

// ---------------------------------------------------------------------------
// Basic
// ---------------------------------------------------------------------------

/** No `label` = decorative icon → hidden from screen readers. */
export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const icon = canvasElement.querySelector('dl-icon');
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
  },
});

/** With a `label`, screen readers announce the icon (role="img"). */
export const WithLabel = meta.story({
  args: { name: 'warning', label: 'Unsaved changes' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Unsaved changes' })).toBeVisible();
  },
});

/** `spin` rotates the icon, e.g. a refresh icon while data is loading. */
export const Spinning = meta.story({
  args: { name: 'refresh', spin: true },
});

export const Sizes = meta.story({
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 16px;">
        <dl-icon name="refresh" size="sm" />
        <dl-icon name="refresh" size="md" />
        <dl-icon name="refresh" size="lg" />
        <span style="font-size: 32px;">
          <dl-icon name="refresh" /> inherit
        </span>
      </div>
    `,
  }),
});

/** Every built-in icon with its name. */
export const Gallery = meta.story({
  render: () => ({
    props: { names: Object.keys(DL_ICONS) },
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 12px;">
        @for (name of names; track name) {
          <div
            style="display: flex; flex-direction: column; align-items: center; gap: 8px;
                   padding: 16px; border: 1px solid var(--dl-color-border); border-radius: var(--dl-radius-md);"
          >
            <dl-icon [name]="name" size="lg" />
            <code style="font-size: 12px; color: var(--dl-color-text-muted);">{{ name }}</code>
          </div>
        }
      </div>
    `,
  }),
});

// ---------------------------------------------------------------------------
// Used together with dl-button
// ---------------------------------------------------------------------------

/** Icon + text: the icon is decorative (no label), the button text says what it does. */
export const InButton = meta.story({
  args: { onClick: fn() },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 12px;">
        <button dl-button (click)="onClick()"><dl-icon name="refresh" /> Refresh</button>
        <button dl-button variant="secondary"><dl-icon name="plus" /> Add item</button>
        <button dl-button variant="danger"><dl-icon name="trash" /> Delete</button>
      </div>
    `,
  }),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Refresh' }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

/** Icon-only button: no visible text, so the BUTTON needs an aria-label. */
export const IconOnlyButton = meta.story({
  render: () => ({
    template: `
      <div style="display: flex; gap: 12px;">
        <button dl-button variant="ghost" aria-label="Refresh data"><dl-icon name="refresh" /></button>
        <button dl-button variant="ghost" aria-label="Delete item"><dl-icon name="trash" /></button>
        <button dl-button variant="ghost" aria-label="Close"><dl-icon name="close" /></button>
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Refresh data' })).toBeVisible();
  },
});
