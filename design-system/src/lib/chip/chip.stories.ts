import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsChipComponent } from './chip.component';

const meta: Meta<LsChipComponent> = {
  title: 'Design System/Chip',
  component: LsChipComponent,
  decorators: [moduleMetadata({ imports: [LsChipComponent] })],
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    icon: { control: 'text' }
  },
  args: { label: 'Analyser un document', icon: '⚡' }
};

export default meta;
type Story = StoryObj<LsChipComponent>;

export const Default: Story = {
  render: args => ({
    props: args,
    template: `<ls-chip [label]="label" [icon]="icon" />`
  })
};

export const ActionRow: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <ls-chip label="Analyser un document" icon="⚡" />
        <ls-chip label="Créer un rapport" icon="📊" />
        <ls-chip label="Générer du code" icon="</>" />
        <ls-chip label="Rechercher des infos" icon="🔍" />
      </div>
    `
  })
};
