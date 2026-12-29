import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsNavItemComponent } from './nav-item.component';
import { LsBadgeComponent } from '../badge/badge.component';

const meta: Meta<LsNavItemComponent> = {
  title: 'Design System/NavItem',
  component: LsNavItemComponent,
  decorators: [moduleMetadata({ imports: [LsNavItemComponent, LsBadgeComponent] })],
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    icon: { control: 'text' },
    active: { control: 'boolean' }
  },
  args: { label: 'Documents', icon: '📄', active: false }
};

export default meta;
type Story = StoryObj<LsNavItemComponent>;

// Fond sombre pour visualiser le pattern sidebar
const darkDecorator = (story: any) => ({
  template: `<div style="background:var(--ls-sidebar-bg);padding:16px;border-radius:12px;width:260px">${story.template}</div>`,
  props: story.props
});

export const Default: Story = {
  render: args => ({
    props: args,
    template: `<ls-nav-item [label]="label" [icon]="icon" [active]="active" />`
  })
};

export const SidebarList: Story = {
  decorators: [darkDecorator],
  render: () => ({
    template: `
      <div style="display:flex;flex-direction:column;gap:4px">
        <ls-nav-item label="Nouveau chat" icon="💬" [active]="true" />
        <ls-nav-item label="Mes conversations" icon="🕘">
          <ls-badge navBadge tone="neutral">12</ls-badge>
        </ls-nav-item>
        <ls-nav-item label="Agents" icon="✨" />
        <ls-nav-item label="Documents" icon="📄" />
        <ls-nav-item label="Paramètres" icon="⚙️" />
      </div>
    `
  })
};
