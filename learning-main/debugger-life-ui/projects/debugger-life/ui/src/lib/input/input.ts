import { ChangeDetectionStrategy, Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** Allowed input types. */
export type DlInputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';

// A counter shared by all dl-input instances, used to give each one a unique id
// (needed to connect the <label> to its <input>).
let nextId = 0;

/**
 * Text input of @debugger-life/ui, with a label, hint and error message.
 *
 * It works with Angular forms (`formControlName`, `[formControl]`, `ngModel`)
 * because it implements `ControlValueAccessor` (see below).
 *
 * ```html
 * <dl-input label="Email" type="email" formControlName="email" hint="We never share it" />
 * ```
 */
@Component({
  selector: 'dl-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // STEP 1 of ControlValueAccessor: tell Angular forms
  // "this component can be used as a form control".
  // - NG_VALUE_ACCESSOR = the "slot" Angular forms look into
  // - useExisting       = use THIS component instance
  // - forwardRef        = needed because DlInput is not defined yet at this line
  // - multi: true       = add to the list, don't replace other accessors
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DlInput),
      multi: true,
    },
  ],
  template: `
    @if (label()) {
      <!-- [for]="id" connects the label to the input: clicking the label focuses the input,
           and screen readers read the label when the input is focused -->
      <label class="dl-input__label" [for]="id">{{ label() }}</label>
    }

    <input
      class="dl-input__field"
      [id]="id"
      [type]="type()"
      [placeholder]="placeholder()"
      [value]="value()"
      [disabled]="isDisabled()"
      [attr.aria-invalid]="error() ? 'true' : null"
      [attr.aria-describedby]="error() || hint() ? messageId : null"
      (input)="handleInput($event)"
      (blur)="onTouched()"
    />

    <!-- Error wins over hint. aria-describedby (above) makes screen readers read this text too -->
    @if (error()) {
      <p class="dl-input__message dl-input__message--error" [id]="messageId">{{ error() }}</p>
    } @else if (hint()) {
      <p class="dl-input__message" [id]="messageId">{{ hint() }}</p>
    }
  `,
  styleUrl: './input.scss',
  host: {
    class: 'dl-input',
    '[class.dl-input--invalid]': '!!error()',
    '[class.dl-input--disabled]': 'isDisabled()',
  },
})
// STEP 2 of ControlValueAccessor: implement its 4 methods (below).
export class DlInput implements ControlValueAccessor {
  // ---------------------------------------------------------------------------
  // Inputs (set from HTML)
  // ---------------------------------------------------------------------------

  /** Text shown above the input. */
  readonly label = input('');

  /** Input type: text, email, password, number... */
  readonly type = input<DlInputType>('text');

  /** Grey example text shown when empty. */
  readonly placeholder = input('');

  /** Helper text shown below the input. */
  readonly hint = input('');

  /** Error text shown below the input (in red). When set, the input is marked invalid. */
  readonly error = input('');

  // ---------------------------------------------------------------------------
  // Internal state
  // ---------------------------------------------------------------------------

  /** Unique ids, e.g. "dl-input-0", to connect label/message to the input. */
  protected readonly id = `dl-input-${nextId++}`;
  protected readonly messageId = `${this.id}-message`;

  /** The current text in the input. */
  protected readonly value = signal('');

  /** Disabled state. Set by Angular forms (e.g. `control.disable()`). */
  protected readonly isDisabled = signal(false);

  // These start as "do nothing" functions. Angular forms replaces them
  // with real ones by calling registerOnChange / registerOnTouched.
  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  /** Runs on every key press: update our value AND tell the form. */
  protected handleInput(event: Event): void {
    const text = (event.target as HTMLInputElement).value;
    this.value.set(text);
    this.onChange(text); // → form control value is updated
  }

  // ---------------------------------------------------------------------------
  // ControlValueAccessor methods (Angular forms calls these, not you)
  // ---------------------------------------------------------------------------

  /** FORM → COMPONENT: the form gives us a value (e.g. `control.setValue('a@b.com')`). */
  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  /** The form gives us a function to call when the user CHANGES the value. */
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  /** The form gives us a function to call when the user LEAVES the input (blur → "touched"). */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /** The form tells us to disable/enable (e.g. `control.disable()`). */
  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }
}
