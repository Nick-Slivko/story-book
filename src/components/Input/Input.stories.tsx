import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextInput: Story = {
  args: {
    type: 'text',
    placeholder: 'Enter text...',
    label: 'Text Input',
  },
};

export const TextInputWithClear: Story = {
  args: {
    type: 'text',
    placeholder: 'Type something...',
    clearable: true,
    label: 'Clearable Text Input',
    defaultValue: 'Sample text',
  },
};

export const PasswordInput: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    label: 'Password Input',
  },
};

export const PasswordInputWithClear: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password...',
    clearable: true,
    label: 'Password with Clear',
    defaultValue: 'password123',
  },
};

export const NumberInput: Story = {
  args: {
    type: 'number',
    placeholder: 'Enter a number...',
    label: 'Number Input',
  },
};

export const EmailInput: Story = {
  args: {
    type: 'email',
    placeholder: 'Enter email...',
    label: 'Email Input',
    clearable: true,
    defaultValue: 'user@example.com',
  },
};

export const DisabledInput: Story = {
  args: {
    type: 'text',
    placeholder: 'Disabled input',
    label: 'Disabled',
    disabled: true,
    defaultValue: 'Cannot edit',
  },
};

export const RequiredInput: Story = {
  args: {
    type: 'text',
    placeholder: 'This field is required',
    label: 'Required Field',
    required: true,
  },
};
