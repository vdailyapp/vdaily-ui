import type { Meta, StoryObj } from '@storybook/nextjs';
import { Home, Settings, User, FileText } from 'lucide-react';

import { Menu } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Menu>;
type ComponentStory = StoryObj<typeof Menu>;

const meta: ComponentMeta = {
  title: 'UI/Menu',
  component: Menu,
  tags: ['autodocs'],
};

export default meta;

const sampleMenuItems = [
  {
    id: 'home',
    label: 'Home',
    icon: <Home size={16} />,
    href: '/',
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: <User size={16} />,
    children: [
      {
        id: 'view-profile',
        label: 'View Profile',
      },
      {
        id: 'edit-profile',
        label: 'Edit Profile',
      },
    ],
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: <FileText size={16} />,
    children: [
      {
        id: 'my-documents',
        label: 'My Documents',
      },
      {
        id: 'shared-documents',
        label: 'Shared Documents',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Settings size={16} />,
  },
];

export const Vertical: ComponentStory = {
  args: {
    items: sampleMenuItems,
    layout: 'vertical',
    activeItemId: 'home',
    onItemClick: (item) => console.log('Menu item clicked:', item),
  },
};

export const Horizontal: ComponentStory = {
  args: {
    items: sampleMenuItems,
    layout: 'horizontal',
    activeItemId: 'home',
    onItemClick: (item) => console.log('Menu item clicked:', item),
  },
};

export const WithSubmenu: ComponentStory = {
  args: {
    items: sampleMenuItems,
    layout: 'vertical',
    activeItemId: 'view-profile',
    onItemClick: (item) => console.log('Menu item clicked:', item),
    submenuIndent: true,
  },
};
