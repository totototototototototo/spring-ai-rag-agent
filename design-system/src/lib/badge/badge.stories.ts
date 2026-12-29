import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsBadgeComponent } from './badge.component';

const meta: Meta<LsBadgeComponent> = {
  title: 'Design System/Badge',
  component: LsBadgeComponent,
  decorators: [moduleMetadata({ imports: [LsBadgeComponent] })],
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'danger', 'neutral']
    }
  }
};

export default meta;
type Story = StoryObj<LsBadgeComponent>;

export const All: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <ls-badge tone="primary">Primary</ls-badge>
        <ls-badge tone="success">Success</ls-badge>
        <ls-badge tone="warning">Warning</ls-badge>
        <ls-badge tone="danger">Danger</ls-badge>
        <ls-badge tone="neutral">Neutral</ls-badge>
      </div>
    `
  })
};
