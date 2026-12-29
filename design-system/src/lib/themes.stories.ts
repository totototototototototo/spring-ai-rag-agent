import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsButtonComponent } from './lib/button/button.component';
import { LsCardComponent } from './lib/card/card.component';
import { LsBadgeComponent } from './lib/badge/badge.component';
import { LsAvatarComponent } from './lib/avatar/avatar.component';
import { LsInputComponent } from './lib/input/input.component';
import { FormsModule } from '@angular/forms';

const meta: Meta = {
  title: 'Design System/Themes',
  decorators: [
    moduleMetadata({
      imports: [
        LsButtonComponent,
        LsCardComponent,
        LsBadgeComponent,
        LsAvatarComponent,
        LsInputComponent,
        FormsModule
      ]
    })
  ],
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

const showcaseTemplate = `
  <div style="padding:24px;max-width:900px;margin:0 auto">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px">
      <ls-avatar name="Lumera" primary size="lg" />
      <div>
        <h2 style="margin:0;color:var(--ls-text-primary)">Lumera RAG</h2>
        <p style="margin:0;color:var(--ls-text-muted);font-size:var(--ls-font-size-sm)">
          Thème {{ theme }}
        </p>
      </div>
      <div style="margin-left:auto;display:flex;gap:8px">
        <ls-badge tone="success">● En ligne</ls-badge>
        <ls-badge tone="primary">v0.1</ls-badge>
      </div>
    </div>

    <ls-card title="Aperçu des composants" style="margin-bottom:16px">
      <div style="display:flex;flex-direction:column;gap:16px">
        <ls-input label="Votre message" placeholder="Posez une question…" />
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <ls-button variant="primary">Envoyer</ls-button>
          <ls-button variant="secondary">Annuler</ls-button>
          <ls-button variant="ghost">Plus tard</ls-button>
          <ls-button variant="danger">Supprimer</ls-button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <ls-badge tone="primary">Primary</ls-badge>
          <ls-badge tone="success">Success</ls-badge>
          <ls-badge tone="warning">Warning</ls-badge>
          <ls-badge tone="danger">Danger</ls-badge>
          <ls-badge tone="neutral">Neutral</ls-badge>
        </div>
      </div>
    </ls-card>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">
      <ls-card>
        <div style="text-align:center;padding:8px">
          <strong style="font-size:2rem;color:var(--ls-primary)">42</strong>
          <p style="margin:4px 0 0;color:var(--ls-text-muted);font-size:var(--ls-font-size-sm)">documents</p>
        </div>
      </ls-card>
      <ls-card>
        <div style="text-align:center;padding:8px">
          <strong style="font-size:2rem;color:var(--ls-success)">128</strong>
          <p style="margin:4px 0 0;color:var(--ls-text-muted);font-size:var(--ls-font-size-sm)">messages</p>
        </div>
      </ls-card>
      <ls-card>
        <div style="text-align:center;padding:8px">
          <strong style="font-size:2rem;color:var(--ls-warning)">7</strong>
          <p style="margin:4px 0 0;color:var(--ls-text-muted);font-size:var(--ls-font-size-sm)">en cours</p>
        </div>
      </ls-card>
    </div>
  </div>
`;

export const Light: Story = {
  parameters: {
    backgrounds: { default: 'light' }
  },
  globals: { theme: 'light' },
  render: () => ({
    template: `<div data-theme="light">${showcaseTemplate.replace('{{ theme }}', 'light')}</div>`
  })
};

export const Dark: Story = {
  parameters: {
    backgrounds: { default: 'dark' }
  },
  globals: { theme: 'dark' },
  render: () => ({
    template: `<div data-theme="dark">${showcaseTemplate.replace('{{ theme }}', 'dark')}</div>`
  })
};
