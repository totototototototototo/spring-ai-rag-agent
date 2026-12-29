import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type LsMessageRole = 'user' | 'assistant';

/**
 * Bubble de message de chat (pattern « workspace IA »).
 * - user : bulle à droite, fond primaire
 * - assistant : bulle à gauche, fond surface, avec avatar
 */
@Component({
  selector: 'ls-message',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"ls-message ls-role-" + role()' },
  template: `
    <div class="ls-message-avatar">
      <ng-content select="[messageAvatar]">
        <span class="ls-message-avatar-fallback">{{ role() === 'user' ? 'Toi' : 'IA' }}</span>
      </ng-content>
    </div>
    <div class="ls-message-body">
      <div class="ls-message-bubble">
        <ng-content />
      </div>
      @if (timestamp(); as ts) {
        <div class="ls-message-meta">
          <span>{{ ts }}</span>
          @if (role() === 'user') {
            <span class="ls-message-check">✓✓</span>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex;
      gap: var(--ls-space-3);
      max-width: 78%;
    }
    :host(.ls-role-user) {
      flex-direction: row-reverse;
      align-self: flex-end;
    }
    .ls-message-avatar {
      flex-shrink: 0;
    }
    .ls-message-avatar-fallback {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--ls-primary-soft);
      color: var(--ls-primary);
      font-size: var(--ls-font-size-xs);
      font-weight: 700;
    }
    :host(.ls-role-user) .ls-message-avatar-fallback {
      background: var(--ls-primary);
      color: var(--ls-text-on-primary);
    }
    .ls-message-body {
      display: flex;
      flex-direction: column;
      gap: var(--ls-space-1);
      min-width: 0;
    }
    :host(.ls-role-user) .ls-message-body {
      align-items: flex-end;
    }
    .ls-message-bubble {
      padding: var(--ls-space-3) var(--ls-space-4);
      border: 1px solid var(--ls-border);
      border-radius: var(--ls-radius-lg);
      background: var(--ls-surface);
      color: var(--ls-text-primary);
      line-height: 1.6;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    :host(.ls-role-user) .ls-message-bubble {
      background: var(--ls-primary);
      border-color: transparent;
      color: var(--ls-text-on-primary);
      border-bottom-right-radius: var(--ls-radius-sm);
    }
    :host(.ls-role-assistant) .ls-message-bubble {
      border-bottom-left-radius: var(--ls-radius-sm);
    }
    .ls-message-meta {
      display: flex;
      align-items: center;
      gap: var(--ls-space-1);
      font-size: var(--ls-font-size-xs);
      color: var(--ls-text-muted);
    }
    .ls-message-check {
      color: var(--ls-primary);
    }
  `
})
export class LsMessageComponent {
  readonly role = input<LsMessageRole>('assistant');
  readonly timestamp = input('');
}
