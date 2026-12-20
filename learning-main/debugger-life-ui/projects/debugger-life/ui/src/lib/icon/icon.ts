import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { DlIconRegistry } from './icon-registry';
import { DlBuiltInIconName } from './icons';

/** Icon size. `inherit` = same size as the surrounding text (good inside buttons). */
export type DlIconSize = 'inherit' | 'sm' | 'md' | 'lg';

/**
 * Shows an SVG icon by name.
 *
 * ```html
 * <dl-icon name="refresh" />                           <!-- decorative (hidden from screen readers) -->
 * <dl-icon name="warning" label="Unsaved changes" />   <!-- meaningful (read by screen readers) -->
 * <dl-icon name="refresh" spin />                      <!-- rotating, e.g. while reloading -->
 * ```
 *
 * The color comes from the text color (`currentColor`), so an icon inside a
 * red button is automatically red/white like the button text.
 */
@Component({
  selector: 'dl-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <!--
        [attr.d] sets the path safely as an attribute.
        We never use innerHTML for SVGs: that could allow injecting scripts (XSS).
      -->
      <path [attr.d]="path()" />
    </svg>
  `,
  styleUrl: './icon.scss',
  host: {
    '[class]': 'hostClasses()',
    // Accessibility:
    // - with a label  → role="img" + aria-label, so screen readers say the label
    // - without label → aria-hidden, so screen readers skip it (decorative icon)
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
  },
})
export class DlIcon {
  // inject() = get the shared registry service (Angular dependency injection)
  private readonly registry = inject(DlIconRegistry);

  /**
   * Icon name: a built-in icon (autocomplete) or one added with `DlIconRegistry.register()`.
   * `(string & {})` keeps autocomplete for built-in names while still allowing any string.
   */
  readonly name = input.required<DlBuiltInIconName | (string & {})>();

  /** Size: `inherit` (text size, default), `sm` 16px, `md` 20px, `lg` 24px. */
  readonly size = input<DlIconSize>('inherit');

  /**
   * Text for screen readers. Set it only when the icon has a meaning on its own
   * (e.g. an icon-only status). Leave it empty for decorative icons next to text.
   */
  readonly label = input<string>('');

  /** Rotates the icon continuously (e.g. a refresh icon while loading). */
  readonly spin = input(false, { transform: booleanAttribute });

  /** The SVG path for the current name (empty if the name is unknown). */
  protected readonly path = computed(() => this.registry.get(this.name()) ?? '');

  protected readonly hostClasses = computed(() =>
    ['dl-icon', `dl-icon--${this.size()}`, this.spin() ? 'dl-icon--spin' : '']
      .filter(Boolean)
      .join(' '),
  );
}
