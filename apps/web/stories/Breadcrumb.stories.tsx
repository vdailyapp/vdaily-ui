import type { Meta, StoryObj } from '@storybook/nextjs';
import { Breadcrumb } from '@vdailyapp/ui';
import { Home, Package, ShoppingCart, Settings, User, FileText, Folder, ChevronRight } from 'lucide-react';

type ComponentMeta = Meta<typeof Breadcrumb>;
type ComponentStory = StoryObj<typeof Breadcrumb>;

const meta: ComponentMeta = {
  title: 'UI/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  argTypes: {
    separator: {
      control: 'text',
      description: 'Custom separator between breadcrumb items',
    },
    enableCopy: {
      control: 'boolean',
      description: 'Enable copy to clipboard functionality',
    },
    enablePreview: {
      control: 'boolean',
      description: 'Enable hover preview',
    },
  },
};

export default meta;

// Basic breadcrumb with default separator
export const Default: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products' },
      { label: 'Electronics', path: '/products/electronics' },
    ],
  },
};

// Breadcrumb with icons
export const WithIcons: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/', icon: <Home size={16} /> },
      { label: 'Products', path: '/products', icon: <Package size={16} /> },
      { label: 'Electronics', path: '/products/electronics', icon: <ShoppingCart size={16} /> },
    ],
  },
};

// Breadcrumb with hover preview
export const WithPreview: ComponentStory = {
  args: {
    items: [
      {
        label: 'Home',
        path: '/',
        icon: <Home size={16} />,
        preview: 'Return to the main dashboard',
      },
      {
        label: 'Settings',
        path: '/settings',
        icon: <Settings size={16} />,
        preview: 'Manage your account settings and preferences',
      },
      {
        label: 'Profile',
        path: '/settings/profile',
        icon: <User size={16} />,
        preview: 'Update your profile information',
      },
    ],
  },
};

// Breadcrumb with custom preview content
export const WithCustomPreview: ComponentStory = {
  args: {
    items: [
      {
        label: 'Home',
        path: '/',
        icon: <Home size={16} />,
        preview: 'Dashboard',
      },
      {
        label: 'Documents',
        path: '/documents',
        icon: <FileText size={16} />,
        preview: (
          <div className="space-y-1">
            <strong className="block">Documents</strong>
            <p className="text-sm">View all your uploaded documents</p>
          </div>
        ),
      },
      {
        label: 'Reports',
        path: '/documents/reports',
        icon: <Folder size={16} />,
        preview: (
          <div className="space-y-1">
            <strong className="block">Reports Folder</strong>
            <p className="text-sm">Contains 15 files</p>
            <p className="text-xs text-gray-500">Last updated: 2 days ago</p>
          </div>
        ),
      },
    ],
  },
};

// Breadcrumb with custom separator (text)
export const WithCustomSeparator: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/', icon: <Home size={16} /> },
      { label: 'Products', path: '/products', icon: <Package size={16} /> },
      { label: 'Details', path: '/products/123', icon: <ShoppingCart size={16} /> },
    ],
    separator: '→',
  },
};

// Breadcrumb with custom separator (icon)
export const WithIconSeparator: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/', icon: <Home size={16} /> },
      { label: 'Products', path: '/products', icon: <Package size={16} /> },
      { label: 'Details', path: '/products/123', icon: <ShoppingCart size={16} /> },
    ],
    separator: <ChevronRight size={14} className="text-gray-400" />,
  },
};

// Breadcrumb using compound components
export const CompoundComponents: ComponentStory = {
  render: () => (
    <Breadcrumb>
      <Breadcrumb.Item label="Home" path="/" icon={<Home size={16} />} />
      <Breadcrumb.Item label="Products" path="/products" icon={<Package size={16} />} />
      <Breadcrumb.Item
        label="Electronics"
        path="/products/electronics"
        icon={<ShoppingCart size={16} />}
      />
    </Breadcrumb>
  ),
};

// Breadcrumb with compound components and custom separator
export const CompoundWithSeparator: ComponentStory = {
  render: () => (
    <Breadcrumb separator=">">
      <Breadcrumb.Item label="Home" path="/" icon={<Home size={16} />} />
      <Breadcrumb.Item
        label="Settings"
        path="/settings"
        icon={<Settings size={16} />}
        preview="Configure your account"
      />
      <Breadcrumb.Item
        label="Profile"
        path="/settings/profile"
        icon={<User size={16} />}
        preview="Edit your profile"
      />
    </Breadcrumb>
  ),
};

// Long breadcrumb trail
export const LongBreadcrumb: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/', icon: <Home size={16} /> },
      { label: 'Documents', path: '/documents', icon: <FileText size={16} /> },
      { label: 'Projects', path: '/documents/projects', icon: <Folder size={16} /> },
      { label: '2024', path: '/documents/projects/2024', icon: <Folder size={16} /> },
      { label: 'Q1', path: '/documents/projects/2024/q1', icon: <Folder size={16} /> },
      { label: 'Reports', path: '/documents/projects/2024/q1/reports', icon: <FileText size={16} /> },
    ],
  },
};

// Breadcrumb without copy feature
export const WithoutCopy: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/', icon: <Home size={16} /> },
      { label: 'Products', path: '/products', icon: <Package size={16} /> },
      { label: 'Electronics', path: '/products/electronics', icon: <ShoppingCart size={16} /> },
    ],
    enableCopy: false,
  },
};

// Breadcrumb without preview
export const WithoutPreview: ComponentStory = {
  args: {
    items: [
      {
        label: 'Home',
        path: '/',
        icon: <Home size={16} />,
        preview: 'This preview will not show',
      },
      {
        label: 'Settings',
        path: '/settings',
        icon: <Settings size={16} />,
        preview: 'This preview will also not show',
      },
      {
        label: 'Profile',
        path: '/settings/profile',
        icon: <User size={16} />,
      },
    ],
    enablePreview: false,
  },
};

// Minimal breadcrumb (no icons, no preview)
export const Minimal: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/' },
      { label: 'Products', path: '/products' },
      { label: 'Item Details', path: '/products/123' },
    ],
    enableCopy: false,
    enablePreview: false,
  },
};

// Single item breadcrumb
export const SingleItem: ComponentStory = {
  args: {
    items: [{ label: 'Home', path: '/', icon: <Home size={16} /> }],
  },
};

// Two items breadcrumb
export const TwoItems: ComponentStory = {
  args: {
    items: [
      { label: 'Home', path: '/', icon: <Home size={16} /> },
      { label: 'Products', path: '/products', icon: <Package size={16} /> },
    ],
  },
};

// Interactive example with callbacks
export const WithCallbacks: ComponentStory = {
  render: () => (
    <div className="space-y-4">
      <Breadcrumb
        items={[
          { label: 'Home', path: '/', icon: <Home size={16} /> },
          { label: 'Products', path: '/products', icon: <Package size={16} /> },
          { label: 'Electronics', path: '/products/electronics', icon: <ShoppingCart size={16} /> },
        ]}
        onItemClick={(path) => console.log('Clicked:', path)}
        onCopy={(path) => console.log('Copied:', path)}
      />
      <p className="text-sm text-gray-600">
        Check the console for click and copy events
      </p>
    </div>
  ),
};

// Dark mode example
export const DarkMode: ComponentStory = {
  render: () => (
    <div className="dark bg-gray-900 p-8 rounded-lg">
      <Breadcrumb
        items={[
          {
            label: 'Home',
            path: '/',
            icon: <Home size={16} />,
            preview: 'Return to dashboard',
          },
          {
            label: 'Settings',
            path: '/settings',
            icon: <Settings size={16} />,
            preview: 'Configure your account',
          },
          {
            label: 'Profile',
            path: '/settings/profile',
            icon: <User size={16} />,
            preview: 'Edit your profile',
          },
        ]}
      />
    </div>
  ),
};

// Different separator styles
export const SeparatorVariations: ComponentStory = {
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-gray-600 mb-2">Default separator (/):</p>
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Products', path: '/products' },
            { label: 'Details', path: '/products/123' },
          ]}
        />
      </div>
      <div>
        <p className="text-sm text-gray-600 mb-2">Arrow separator (→):</p>
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Products', path: '/products' },
            { label: 'Details', path: '/products/123' },
          ]}
          separator="→"
        />
      </div>
      <div>
        <p className="text-sm text-gray-600 mb-2">Greater than (>):</p>
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Products', path: '/products' },
            { label: 'Details', path: '/products/123' },
          ]}
          separator=">"
        />
      </div>
      <div>
        <p className="text-sm text-gray-600 mb-2">Dot separator (•):</p>
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Products', path: '/products' },
            { label: 'Details', path: '/products/123' },
          ]}
          separator="•"
        />
      </div>
      <div>
        <p className="text-sm text-gray-600 mb-2">Chevron icon separator:</p>
        <Breadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Products', path: '/products' },
            { label: 'Details', path: '/products/123' },
          ]}
          separator={<ChevronRight size={14} />}
        />
      </div>
    </div>
  ),
};
