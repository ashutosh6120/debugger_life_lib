import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** The visual style of the button. */
export type DlButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

/** The size of the button. */
export type DlButtonSize = 'sm' | 'md' | 'lg';

/**
 * Button of @debugger-life/ui.
 *
 * It is an ATTRIBUTE component: you put it on a native `<button>`
 * (the same way Angular Material does with `mat-button`):
 *
 * ```html
 * <button dl-button variant="primary" (click)="save()">Save</button>
 * ```
 *
 * Why an attribute and not `<dl-button>`?
 * Because the real `<button>` element stays in the page, so we get
 * keyboard support, `type="submit"` in forms, `disabled` and screen-reader
 * support from the browser for free.
 */
@Component({
  // Matches any <button> that has the `dl-button` attribute.
  selector: 'button[dl-button]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Spinner shown only while loading -->
    @if (loading()) {
      <span class="dl-button__spinner" aria-hidden="true"></span>
    }

    <!-- ng-content = whatever text/icon the user puts between <button>...</button> -->
    <span class="dl-button__label"><ng-content /></span>
  `,
  styleUrl: './button.scss',
  // `host` = bindings on the <button> element itself (the "host" element).
  host: {
    '[class]': 'hostClasses()',
    // The native button is disabled when `disabled` OR `loading` is true.
    '[disabled]': 'disabled() || loading()',
    // Tells screen readers "this button is busy" while loading.
    '[attr.aria-busy]': 'loading() || null',
  },
})
export class DlButton {
  /** Visual style: `primary` (main action), `secondary`, `danger` (destructive) or `ghost` (minimal). */
  readonly variant = input<DlButtonVariant>('primary');

  /** Size: `sm`, `md` or `lg`. */
  readonly size = input<DlButtonSize>('md');

  /**
   * Shows a spinner and disables the button (e.g. while saving).
   * `booleanAttribute` lets you write just `loading` in HTML instead of `[loading]="true"`.
   */
  readonly loading = input(false, { transform: booleanAttribute });

  /** Disables the button. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Makes the button take the full width of its container. */
  readonly fullWidth = input(false, { transform: booleanAttribute });

  /**
   * CSS classes for the host <button>, following the BEM naming style:
   * block = `dl-button`, modifier = `dl-button--primary`, `dl-button--sm`...
   * `computed()` recalculates only when one of the inputs it reads changes.
   */
  protected readonly hostClasses = computed(() =>
    [
      'dl-button',
      `dl-button--${this.variant()}`,
      `dl-button--${this.size()}`,
      this.loading() ? 'dl-button--loading' : '',
      this.fullWidth() ? 'dl-button--full-width' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
