import { ChangeDetectionStrategy, Component, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { DlIcon } from '../icon/icon';

/**
 * Checkbox of @debugger-life/ui. The label text goes between the tags.
 *
 * Works with Angular forms (value = true / false):
 *
 * ```html
 * <dl-checkbox formControlName="terms">I accept the terms</dl-checkbox>
 * <dl-checkbox [(ngModel)]="rememberMe">Remember me</dl-checkbox>
 * ```
 *
 * HOW IT LOOKS CUSTOM BUT STAYS ACCESSIBLE:
 * The real browser <input type="checkbox"> is still there (keyboard, screen
 * readers, forms all work), but it's made invisible. On top of it we draw our
 * own box (`.dl-checkbox__box`) with a check icon.
 */
@Component({
  selector: 'dl-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // We reuse our own icon component for the ✓ mark
  imports: [DlIcon],
  // Same CVA registration as dl-input (only the class name changes)
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DlCheckbox),
      multi: true,
    },
  ],
  template: `
    <!-- Wrapping everything in <label> = clicking the box OR the text toggles the checkbox -->
    <label class="dl-checkbox__wrapper">
      <!-- The REAL checkbox: invisible, but does all the work -->
      <input
        type="checkbox"
        class="dl-checkbox__native"
        [checked]="checked()"
        [disabled]="isDisabled()"
        (change)="handleChange($event)"
        (blur)="onTouched()"
      />

      <!-- The box we DRAW (only visual, hidden from screen readers) -->
      <span class="dl-checkbox__box" aria-hidden="true">
        @if (checked()) {
          <dl-icon name="check" />
        }
      </span>

      <!-- Label text from the user: <dl-checkbox>THIS TEXT</dl-checkbox> -->
      <span class="dl-checkbox__label"><ng-content /></span>
    </label>
  `,
  styleUrl: './checkbox.scss',
  host: {
    class: 'dl-checkbox',
    '[class.dl-checkbox--disabled]': 'isDisabled()',
  },
})
export class DlCheckbox implements ControlValueAccessor {
  /** Checked or not. This is the VALUE of the checkbox (true / false). */
  protected readonly checked = signal(false);

  /** Disabled state, set by Angular forms. */
  protected readonly isDisabled = signal(false);

  private onChange: (value: boolean) => void = () => {};
  protected onTouched: () => void = () => {};

  /** User clicked: read the new checked state, save it, tell the form. */
  protected handleChange(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.checked.set(isChecked);
    this.onChange(isChecked);
  }

  // ---- ControlValueAccessor (same 4 methods as dl-input, but value is boolean) ----

  writeValue(value: boolean | null): void {
    this.checked.set(!!value); // !! turns null/undefined into false
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
