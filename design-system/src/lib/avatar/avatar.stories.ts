import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsAvatarComponent } from './avatar.component';

const meta: Meta<LsAvatarComponent> = {
  title: 'Design System/Avatar',
  component: LsAvatarComponent,
  decorators: [moduleMetadata({ imports: [LsAvatarComponent] })],
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'text' },
    size: { control: 'select', options: ['md', 'lg'] },
    primary: { control: 'boolean' }
  },
  args: {
    name: 'Ali Kaidi',
    size: 'md',
    primary: false
  }
};

export default meta;
type Story = StoryObj<LsAvatarComponent>;

export const Default: Story = {
  render: args => ({
    props: args,
    template: `<ls-avatar [name]="name" [size]="size" [primary]="primary" />`
  })
};

export const Group: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:8px;align-items:center">
        <ls-avatar name="Ali Kaidi" />
        <ls-avatar name="Marie Dupont" primary />
        <ls-avatar name="John Doe" size="lg" />
        <ls-avatar name="L" primary size="lg" />
      </div>
    `
  })
};
