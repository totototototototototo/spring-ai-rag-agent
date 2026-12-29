import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ls-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"ls-card"' },
  template: `
    @if (title()) {
      <header class="ls-card-header">
        <h3>{{ title() }}</h3>
        <ng-content select="[cardActions]" />
      </header>
    }
    <div class="ls-card-body">
      <ng-content />
    </div>
    @if (footer()) {
      <footer class="ls-card-footer">
        <ng-content select="[cardFooter]" />
      </footer>
    }
  `,
  styles: `
    :host {
      display: block;
      background: var(--ls-surface);
      border: 1px solid var(--ls-border);
      border-radius: var(--ls-radius-xl);
      box-shadow: var(--ls-shadow-md);
      overflow: hidden;
    }
    .ls-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ls-space-3);
      padding: var(--ls-space-4) var(--ls-space-5);
      border-bottom: 1px solid var(--ls-border);
    }
    .ls-card-header h3 {
      margin: 0;
      font-size: var(--ls-font-size-lg);
      color: var(--ls-text-primary);
    }
    .ls-card-body {
      padding: var(--ls-space-5);
    }
    .ls-card-footer {
      padding: var(--ls-space-4) var(--ls-space-5);
      border-top: 1px solid var(--ls-border);
      background: var(--ls-surface-alt);
    }
  `
})
export class LsCardComponent {
  readonly title = input<string>('');
  readonly footer = input<boolean>(false);
}
