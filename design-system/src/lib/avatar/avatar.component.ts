import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ls-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"ls-avatar"' },
  template: `{{ initials() }}`,
  styles: `
    :host {
      display: inline-grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--ls-primary-soft);
      color: var(--ls-primary);
      font-size: var(--ls-font-size-xs);
      font-weight: 700;
      flex-shrink: 0;
      user-select: none;
    }
    :host(.ls-avatar-lg) {
      width: 48px;
      height: 48px;
      font-size: var(--ls-font-size-md);
    }
    :host(.ls-avatar-primary) {
      background: var(--ls-primary);
      color: var(--ls-text-on-primary);
    }
  `
})
export class LsAvatarComponent {
  readonly name = input.required<string>();
  readonly size = input<'md' | 'lg'>('md');
  readonly primary = input(false);

  protected readonly initials = () =>
    this.name()
      .split(/\s+/)
      .map(part => part.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase();

  protected readonly hostSizeClass = () => (this.size() === 'lg' ? 'ls-avatar-lg' : '');
}
