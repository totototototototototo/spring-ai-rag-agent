import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Élément de navigation de sidebar (pattern « workspace IA »).
 * Fond de sidebar toujours sombre (tokens --ls-sidebar-*).
 */
@Component({
  selector: 'ls-nav-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"ls-nav-item" + (active() ? " ls-nav-item-active" : "")',
    '(click)': 'activated.emit()'
  },
  template: `
    @if (icon()) {
      <span class="ls-nav-icon">{{ icon() }}</span>
    }
    <span class="ls-nav-label">{{ label() }}</span>
    <ng-content select="[navBadge]" />
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: var(--ls-space-3);
      width: 100%;
      padding: var(--ls-space-3) var(--ls-space-3);
      border: none;
      border-radius: var(--ls-radius-md);
      background: transparent;
      color: var(--ls-sidebar-text-muted);
      font: inherit;
      font-size: var(--ls-font-size-sm);
      cursor: pointer;
      text-align: left;
      transition: background 0.15s, color 0.15s;
    }
    :host(:hover) {
      background: var(--ls-sidebar-surface-hover);
      color: var(--ls-sidebar-text);
    }
    :host(.ls-nav-item-active) {
      background: var(--ls-sidebar-active-soft);
      color: #fff;
      font-weight: 600;
    }
    :host(.ls-nav-item-active) .ls-nav-icon {
      color: var(--ls-sidebar-active);
    }
    .ls-nav-icon {
      display: inline-grid;
      place-items: center;
      width: 20px;
      font-size: var(--ls-font-size-md);
      flex-shrink: 0;
    }
    .ls-nav-label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `
})
export class LsNavItemComponent {
  readonly label = input.required<string>();
  readonly icon = input('');
  readonly active = input(false);
  readonly activated = output<void>();
}
