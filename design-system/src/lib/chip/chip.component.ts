import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/**
 * Chip d'action (pattern « workspace IA ») : petite pastille cliquable
 * avec icône optionnelle, Used pour les suggestions / actions rapides.
 */
@Component({
  selector: 'ls-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"ls-chip"',
    '(click)': 'activated.emit()'
  },
  template: `
    @if (icon()) {
      <span class="ls-chip-icon">{{ icon() }}</span>
    }
    <span>{{ label() }}</span>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--ls-space-2);
      padding: var(--ls-space-2) var(--ls-space-4);
      border: 1px solid var(--ls-border);
      border-radius: var(--ls-radius-full);
      background: var(--ls-surface);
      color: var(--ls-text-secondary);
      font: inherit;
      font-size: var(--ls-font-size-sm);
      cursor: pointer;
      transition: border-color 0.15s, color 0.15s, background 0.15s;
      white-space: nowrap;
    }
    :host(:hover) {
      border-color: var(--ls-primary);
      color: var(--ls-primary);
      background: var(--ls-primary-soft);
    }
    .ls-chip-icon {
      font-size: var(--ls-font-size-md);
      line-height: 1;
    }
  `
})
export class LsChipComponent {
  readonly label = input.required<string>();
  readonly icon = input('');
  readonly activated = output<void>();
}
