import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import SidebarMenu from './SidebarMenu';
import type { MenuItem } from './SidebarMenu';

const meta = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SidebarMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const SimpleMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Dashboard',
    icon: '📊',
    onClick: () => console.log('Dashboard clicked'),
  },
  {
    id: '2',
    label: 'Profile',
    icon: '👤',
    onClick: () => console.log('Profile clicked'),
  },
  {
    id: '3',
    label: 'Settings',
    icon: '⚙️',
    onClick: () => console.log('Settings clicked'),
  },
];

const NestedMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Dashboard',
    icon: '📊',
    onClick: () => console.log('Dashboard clicked'),
  },
  {
    id: '2',
    label: 'Products',
    icon: '📦',
    children: [
      {
        id: '2-1',
        label: 'All Products',
        onClick: () => console.log('All Products clicked'),
      },
      {
        id: '2-2',
        label: 'Add Product',
        onClick: () => console.log('Add Product clicked'),
      },
      {
        id: '2-3',
        label: 'Categories',
        children: [
          {
            id: '2-3-1',
            label: 'Electronics',
            onClick: () => console.log('Electronics clicked'),
          },
          {
            id: '2-3-2',
            label: 'Clothing',
            onClick: () => console.log('Clothing clicked'),
          },
        ],
      },
    ],
  },
  {
    id: '3',
    label: 'Users',
    icon: '👥',
    children: [
      {
        id: '3-1',
        label: 'Manage Users',
        onClick: () => console.log('Manage Users clicked'),
      },
      {
        id: '3-2',
        label: 'Roles',
        onClick: () => console.log('Roles clicked'),
      },
    ],
  },
  {
    id: '4',
    label: 'Settings',
    icon: '⚙️',
    onClick: () => console.log('Settings clicked'),
  },
];

const SidebarMenuDemo = ({ items }: { items: MenuItem[] }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={{ height: '100vh', position: 'relative' }}>
      <div style={{ padding: '2rem', background: '#f5f5f5', minHeight: '100vh' }}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            cursor: 'pointer',
            marginBottom: '2rem',
          }}
        >
          {isOpen ? 'Close Menu' : 'Open Menu'}
        </button>
        <h1>Page Content</h1>
        <p>Click the menu button to toggle the sidebar. Click the background to close it.</p>
      </div>
      <SidebarMenu
        items={items}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
};

export const SimpleMenu: Story = {
  args: {
    items: SimpleMenuItems,
    isOpen: true,
    onClose: () => {},
  },
  render: () => <SidebarMenuDemo items={SimpleMenuItems} />,
};

export const NestedMenu: Story = {
  args: {
    items: NestedMenuItems,
    isOpen: true,
    onClose: () => {},
  },
  render: () => <SidebarMenuDemo items={NestedMenuItems} />,
};

export const OpenState: Story = {
  args: {
    items: NestedMenuItems,
    isOpen: true,
    onClose: () => {},
  },
  render: () => (
    <div style={{ height: '100vh', position: 'relative' }}>
      <div style={{ padding: '2rem', background: '#f5f5f5', minHeight: '100vh' }}>
        <h1>Page Content</h1>
        <p>The sidebar is open by default.</p>
      </div>
      <SidebarMenu
        items={NestedMenuItems}
        isOpen={true}
        onClose={() => {}}
      />
    </div>
  ),
};

export const ClosedState: Story = {
  args: {
    items: NestedMenuItems,
    isOpen: false,
    onClose: () => {},
  },
  render: () => (
    <div style={{ height: '100vh', position: 'relative' }}>
      <div style={{ padding: '2rem', background: '#f5f5f5', minHeight: '100vh' }}>
        <h1>Page Content</h1>
        <p>The sidebar is closed.</p>
      </div>
      <SidebarMenu
        items={NestedMenuItems}
        isOpen={false}
        onClose={() => {}}
      />
    </div>
  ),
};
