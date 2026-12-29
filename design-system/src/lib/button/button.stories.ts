import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LsButtonComponent } from './button.component';

const meta: Meta<LsButtonComponent> = {
  title: 'Design System/Button',
  component: LsButtonComponent,
  decorators: [
    moduleMetadata({ imports: [LsButtonComponent] })
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger']
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    }
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false
  }
};

export default meta;
type Story = StoryObj<LsButtonComponent>;

export const Primary: Story = {
  args: { variant: 'primary' },
  render: args => ({
    props: args,
    template: `<ls-button [variant]="variant" [size]="size" [disabled]="disabled">Envoyer</ls-button>`
  })
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
  render: args => ({
    props: args,
    template: `<ls-button [variant]="variant" [size]="size">Annuler</ls-button>`
  })
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
  render: args => ({
    props: args,
    template: `<ls-button [variant]="variant" [size]="size">Plus tard</ls-button>`
  })
};

export const Danger: Story = {
  args: { variant: 'danger' },
  render: args => ({
    props: args,
    template: `<ls-button [variant]="variant" [size]="size">Supprimer</ls-button>`
  })
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center">
        <ls-button variant="primary">Primary</ls-button>
        <ls-button variant="secondary">Secondary</ls-button>
        <ls-button variant="ghost">Ghost</ls-button>
        <ls-button variant="danger">Danger</ls-button>
      </div>
    `
  })
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div style="display:flex;gap:12px;align-items:center">
        <ls-button size="sm">Small</ls-button>
        <ls-button size="md">Medium</ls-button>
        <ls-button size="lg">Large</ls-button>
      </div>
    `
  })
};
