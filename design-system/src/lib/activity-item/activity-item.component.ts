import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type LsActivityStatus = 'pending' | 'running' | 'success' | 'error';

/**
 * Élément de timeline « activité de l'agent » (pattern « workspace IA »).
 * Affiche une étape avec icône, titre, sous-titre, statut et horodatage.
 */
@Component({
  selector: 'ls-activity-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"ls-activity ls-status-" + status()' },
  template: `
    <span class="ls-activity-icon">
      @if (status() === 'success') {<span class="ls-activity-dot ls-dot-success">✓</span>}
      @else if (status() === 'error') {<span class="ls-activity-dot ls-dot-error">✕</span>}
      @else if (status() === 'running') {<span class="ls-activity-dot ls-dot-running"></span>}
      @else {<span class="ls-activity-dot ls-dot-pending"></span>}
    </span>
    <div class="ls-activity-body">
      <div class="ls-activity-title">{{ title() }}</div>
      @if (subtitle(); as sub) {
        <div class="ls-activity-subtitle">{{ sub }}</div>
      }
    </div>
    @if (time(); as t) {
      <span class="ls-activity-time">{{ t }}</span>
    }
  `,
  styles: `
    :host {
      display: flex;
      align-items: flex-start;
      gap: var(--ls-space-3);
      padding: var(--ls-space-2) 0;
    }
    .ls-activity-icon {
      flex-shrink: 0;
      padding-top: 2px;
    }
    .ls-activity-dot {
      display: inline-grid;
      place-items: center;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      font-size: 12px;
      font-weight: 700;
    }
    .ls-dot-success {
      background: var(--ls-success-soft);
      color: var(--ls-success);
    }
    .ls-dot-error {
      background: var(--ls-danger-soft);
      color: var(--ls-danger);
    }
    .ls-dot-running {
      background: var(--ls-primary-soft);
      border: 2px solid var(--ls-primary);
      border-top-color: transparent;
      animation: ls-spin 0.9s linear infinite;
    }
    .ls-dot-pending {
      background: var(--ls-surface-sunken);
      border: 2px solid var(--ls-border-strong);
    }
    @keyframes ls-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .ls-activity-body {
      flex: 1;
      min-width: 0;
    }
    .ls-activity-title {
      font-size: var(--ls-font-size-sm);
      font-weight: 600;
      color: var(--ls-text-primary);
    }
    .ls-activity-subtitle {
      margin-top: 2px;
      font-size: var(--ls-font-size-xs);
      color: var(--ls-text-muted);
    }
    .ls-activity-time {
      flex-shrink: 0;
      font-size: var(--ls-font-size-xs);
      color: var(--ls-text-muted);
      font-variant-numeric: tabular-nums;
    }
  `
})
export class LsActivityItemComponent {
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly status = input<LsActivityStatus>('pending');
  readonly time = input('');
}
