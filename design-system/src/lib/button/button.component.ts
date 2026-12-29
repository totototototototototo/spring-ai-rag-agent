import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export type LsButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type LsButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ls-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.type]': 'type()',
    '[attr.disabled]': 'disabled() ? true : null',
    '(click)': 'onClick($event)'
  },
  template: `
    <ng-content />
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--ls-space-2);
      border: 1px solid transparent;
      border-radius: var(--ls-radius-md);
      font-family: var(--ls-font-family);
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s;
      white-space: nowrap;
      user-select: none;
    }
    :host(:disabled) {
      opacity: 0.5;
      cursor: not-allowed;
    }
    :host(:focus-visible) {
      outline: none;
      box-shadow: var(--ls-shadow-glow);
    }

    /* Variants */
    :host(.ls-variant-primary) {
      background: var(--ls-primary);
      color: var(--ls-text-on-primary);
    }
    :host(.ls-variant-primary:hover:not(:disabled)) {
      background: var(--ls-primary-hover);
    }
    :host(.ls-variant-secondary) {
      background: var(--ls-surface);
      color: var(--ls-text-primary);
      border-color: var(--ls-border-strong);
    }
    :host(.ls-variant-secondary:hover:not(:disabled)) {
      background: var(--ls-surface-alt);
    }
    :host(.ls-variant-ghost) {
      background: transparent;
      color: var(--ls-text-secondary);
    }
    :host(.ls-variant-ghost:hover:not(:disabled)) {
      background: var(--ls-surface-alt);
      color: var(--ls-text-primary);
    }
    :host(.ls-variant-danger) {
      background: var(--ls-danger);
      color: #fff;
    }
    :host(.ls-variant-danger:hover:not(:disabled)) {
      filter: brightness(1.1);
    }

    /* Sizes */
    :host(.ls-size-sm) {
      padding: var(--ls-space-1) var(--ls-space-3);
      font-size: var(--ls-font-size-xs);
      border-radius: var(--ls-radius-sm);
    }
    :host(.ls-size-md) {
      padding: var(--ls-space-2) var(--ls-space-4);
      font-size: var(--ls-font-size-sm);
    }
    :host(.ls-size-lg) {
      padding: var(--ls-space-3) var(--ls-space-5);
      font-size: var(--ls-font-size-md);
    }
  `
})
export class LsButtonComponent {
  readonly variant = input<LsButtonVariant>('primary');
  readonly size = input<LsButtonSize>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly disabled = input(false);
  readonly clicked = output<MouseEvent>();

  protected readonly hostClasses = () =>
    `ls-variant-${this.variant()} ls-size-${this.size()}`;

  protected onClick(event: MouseEvent): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }
}
