import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type LsBadgeTone = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

@Component({
  selector: 'ls-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"ls-badge ls-tone-" + tone()' },
  template: `<ng-content />`,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--ls-space-1);
      padding: 2px var(--ls-space-3);
      border-radius: var(--ls-radius-full);
      font-size: var(--ls-font-size-xs);
      font-weight: 700;
      line-height: 1.6;
    }
    .ls-tone-primary {
      background: var(--ls-primary-soft);
      color: var(--ls-primary);
    }
    .ls-tone-success {
      background: var(--ls-success-soft);
      color: var(--ls-success);
    }
    .ls-tone-warning {
      background: var(--ls-warning-soft);
      color: var(--ls-warning);
    }
    .ls-tone-danger {
      background: var(--ls-danger-soft);
      color: var(--ls-danger);
    }
    .ls-tone-neutral {
      background: var(--ls-surface-sunken);
      color: var(--ls-text-muted);
    }
  `
})
export class LsBadgeComponent {
  readonly tone = input<LsBadgeTone>('primary');
}
