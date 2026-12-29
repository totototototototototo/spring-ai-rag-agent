import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsActivityItemComponent } from './activity-item.component';

const meta: Meta<LsActivityItemComponent> = {
  title: 'Design System/ActivityItem',
  component: LsActivityItemComponent,
  decorators: [moduleMetadata({ imports: [LsActivityItemComponent] })],
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    status: { control: 'select', options: ['pending', 'running', 'success', 'error'] },
    time: { control: 'text' }
  },
  args: { title: 'Analyse des données', subtitle: 'Traitement en cours…', status: 'running', time: '10:24' }
};

export default meta;
type Story = StoryObj<LsActivityItemComponent>;

export const Default: Story = {
  render: args => ({
    props: args,
    template: `<ls-activity-item [title]="title" [subtitle]="subtitle" [status]="status" [time]="time" />`
  })
};

export const Timeline: Story = {
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:4px;max-width:320px">
        <ls-activity-item title="Analyse des données" subtitle="Traitement en cours…" status="running" time="10:24" />
        <ls-activity-item title="Appel API – Rapport Service" subtitle="Succès • 245ms" status="success" time="10:23" />
        <ls-activity-item title="Lecture du document" subtitle="Succès • 1.2s" status="success" time="10:23" />
        <ls-activity-item title="Génération de la réponse" subtitle="En attente…" status="pending" time="10:23" />
      </div>
    `
  })
};
