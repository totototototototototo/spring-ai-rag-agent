import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsCardComponent } from './card.component';
import { LsButtonComponent } from '../button/button.component';
import { LsBadgeComponent } from '../badge/badge.component';

const meta: Meta<LsCardComponent> = {
  title: 'Design System/Card',
  component: LsCardComponent,
  decorators: [
    moduleMetadata({ imports: [LsCardComponent, LsButtonComponent, LsBadgeComponent] })
  ],
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<LsCardComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <ls-card title="Base de connaissances">
        <p style="color:var(--ls-text-muted);margin:0">
          Importez des documents PDF, TXT ou MD pour les interroger.
        </p>
      </ls-card>
    `
  })
};

export const WithActions: Story = {
  render: () => ({
    template: `
      <ls-card title="Conversation">
        <span cardActions>
          <ls-badge tone="success">En ligne</ls-badge>
        </span>
        <p style="color:var(--ls-text-muted);margin:0">
          Discutez avec votre agent RAG.
        </p>
        <div cardFooter style="display:flex;gap:8px;justify-content:flex-end">
          <ls-button variant="ghost" size="sm">Effacer</ls-button>
          <ls-button variant="primary" size="sm">Nouvelle conversation</ls-button>
        </div>
      </ls-card>
    `
  })
};
