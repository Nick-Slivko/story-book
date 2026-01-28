import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Toast from './Toast';
import type { ToastProps } from './Toast';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

const ToastDemo = (props: ToastProps) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return <Toast {...props} onClose={() => setVisible(false)} />;
};

export const SuccessToast: Story = {
  args: {
    type: 'success',
    message: 'Operation completed successfully!',
  },
  render: (args) => <ToastDemo {...args} />,
};

export const ErrorToast: Story = {
  args: {
    type: 'error',
    message: 'An error occurred. Please try again.',
  },
  render: (args) => <ToastDemo {...args} />,
};

export const WarningToast: Story = {
  args: {
    type: 'warning',
    message: 'Please review your changes before proceeding.',
  },
  render: (args) => <ToastDemo {...args} />,
};

export const InfoToast: Story = {
  args: {
    type: 'info',
    message: 'Here\'s some useful information for you.',
  },
  render: (args) => <ToastDemo {...args} />,
};

export const WithCloseButton: Story = {
  args: {
    type: 'success',
    message: 'Toast with manual close button',
    showClose: true,
  },
  render: (args) => <ToastDemo {...args} />,
};

export const ShortDuration: Story = {
  args: {
    type: 'info',
    message: 'This toast will close in 2 seconds',
    duration: 2000,
  },
  render: (args) => <ToastDemo {...args} />,
};

export const LongDuration: Story = {
  args: {
    type: 'warning',
    message: 'This toast will close in 10 seconds',
    duration: 10000,
  },
  render: (args) => <ToastDemo {...args} />,
};

export const NoDuration: Story = {
  args: {
    type: 'info',
    message: 'This toast won\'t auto-dismiss',
    duration: 0,
    showClose: true,
  },
  render: (args) => <ToastDemo {...args} />,
};
