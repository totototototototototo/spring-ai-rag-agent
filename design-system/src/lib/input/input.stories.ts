import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { FormsModule } from '@angular/forms';
import { LsInputComponent } from './input.component';

const meta: Meta<LsInputComponent> = {
  title: 'Design System/Input',
  component: LsInputComponent,
  decorators: [moduleMetadata({ imports: [LsInputComponent, FormsModule] })],
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    hint: { control: 'text' },
    invalid: { control: 'boolean' }
  }
};

export default meta;
type Story = StoryObj<LsInputComponent>;

export const Default: Story = {
  render: args => ({
    props: args,
    template: `<ls-input [label]="label" [placeholder]="placeholder" [hint]="hint" [invalid]="invalid" />`
  }),
  args: {
    label: 'Ta question',
    placeholder: 'Ex : Quels sont les points clés ?',
    hint: '',
    invalid: false
  }
};

export const WithHint: Story = {
  render: args => ({
    props: args,
    template: `<ls-input [label]="label" [placeholder]="placeholder" [hint]="hint" />`
  }),
  args: {
    label: 'Email',
    placeholder: 'vous@exemple.com',
    hint: 'Nous ne partagerons jamais votre email.'
  }
};

export const Invalid: Story = {
  render: args => ({
    props: args,
    template: `<ls-input [label]="label" [placeholder]="placeholder" [invalid]="true" hint="Ce champ est requis" />`
  }),
  args: {
    label: 'Nom',
    placeholder: 'Votre nom'
  }
};
