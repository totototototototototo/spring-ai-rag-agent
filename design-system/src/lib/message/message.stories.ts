import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsMessageComponent } from './message.component';
import { LsAvatarComponent } from '../avatar/avatar.component';
import { LsBadgeComponent } from '../badge/badge.component';

const meta: Meta<LsMessageComponent> = {
  title: 'Design System/Message',
  component: LsMessageComponent,
  decorators: [moduleMetadata({ imports: [LsMessageComponent, LsAvatarComponent, LsBadgeComponent] })],
  tags: ['autodocs'],
  argTypes: {
    role: { control: 'select', options: ['user', 'assistant'] },
    timestamp: { control: 'text' }
  },
  args: { role: 'assistant', timestamp: '10:24' }
};

export default meta;
type Story = StoryObj<LsMessageComponent>;

export const Assistant: Story = {
  render: args => ({
    props: args,
    template: `
      <ls-message [role]="role" [timestamp]="timestamp">
        <ls-avatar messageAvatar name="Lumera" />
        Je consulte le rapport de paiement et j'exécute les analyses demandées.
      </ls-message>
    `
  })
};

export const User: Story = {
  render: args => ({
    props: args,
    template: `
      <ls-message [role]="role" [timestamp]="timestamp">
        <ls-avatar messageAvatar name="Ali Kaidi" [primary]="true" />
        Analyse le dernier rapport de paiement
      </ls-message>
    `
  }),
  args: { role: 'user' }
};

export const Conversation: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:16px;max-width:720px">
        <ls-message role="user" timestamp="10:24">
          <ls-avatar messageAvatar name="Ali Kaidi" [primary]="true" />
          Analyse le dernier rapport de paiement
        </ls-message>
        <ls-message role="assistant" timestamp="10:24">
          <ls-avatar messageAvatar name="Lumera" />
          <div>
            <ls-badge tone="primary" style="margin-bottom:8px">Analyse en cours…</ls-badge>
            <p style="margin:0">Je consulte le rapport de paiement et j'exécute les analyses demandées.</p>
          </div>
        </ls-message>
      </div>
    `
  })
};
