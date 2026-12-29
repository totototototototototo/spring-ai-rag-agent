import { ChangeDetectionStrategy, Component, forwardRef, input, output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'ls-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => LsInputComponent),
      multi: true
    }
  ],
  host: { '[class]': '"ls-field"' },
  template: `
    @if (label()) {
      <label class="ls-label" [for]="inputId">{{ label() }}</label>
    }
    <div class="ls-input-wrap" [class.ls-invalid]="invalid()">
      <input
        [id]="inputId"
        class="ls-input"
        [type]="type()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [value]="value"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />
      <ng-content select="[inputSuffix]" />
    </div>
    @if (hint(); as h) {
      <p class="ls-hint">{{ h }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .ls-label {
      display: block;
      margin-bottom: var(--ls-space-2);
      font-size: var(--ls-font-size-sm);
      font-weight: 600;
      color: var(--ls-text-secondary);
    }
    .ls-input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }
    .ls-input {
      width: 100%;
      padding: var(--ls-space-3) var(--ls-space-4);
      border: 1px solid var(--ls-border-strong);
      border-radius: var(--ls-radius-md);
      background: var(--ls-surface);
      color: var(--ls-text-primary);
      font-family: var(--ls-font-family);
      font-size: var(--ls-font-size-md);
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .ls-input::placeholder {
      color: var(--ls-text-disabled);
    }
    .ls-input:focus {
      outline: none;
      border-color: var(--ls-border-focus);
      box-shadow: var(--ls-shadow-glow);
    }
    .ls-input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .ls-input-wrap.ls-invalid .ls-input {
      border-color: var(--ls-danger);
    }
    .ls-hint {
      margin: var(--ls-space-1) 0 0;
      font-size: var(--ls-font-size-xs);
      color: var(--ls-text-muted);
    }
  `
})
export class LsInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('');
  readonly type = input('text');
  readonly hint = input('');
  readonly invalid = input(false);
  readonly inputId = `ls-input-${Math.random().toString(36).slice(2, 8)}`;
  readonly valueChange = output<string>();

  protected value = '';
  protected disabled = false;
  protected onTouched: () => void = () => {};
  private onChange: (value: string) => void = () => {};

  public writeValue(value: string): void {
    this.value = value ?? '';
  }
  public registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }
  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  public setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  protected onInput(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.value = val;
    this.onChange(val);
    this.valueChange.emit(val);
  }
}
