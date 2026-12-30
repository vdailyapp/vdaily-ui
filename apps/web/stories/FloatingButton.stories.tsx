import type { Meta, StoryObj } from '@storybook/nextjs';
import { MessageSquare, Edit3, Settings, Plus } from 'lucide-react';

import { FloatingActionButton } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof FloatingActionButton>;
type ComponentStory = StoryObj<typeof FloatingActionButton>;

const meta: ComponentMeta = {
  title: 'UI/FloatingButton',
  component: FloatingActionButton,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    icon: <Plus size={20} />,
    onClick: () => console.log('Floating button clicked!'),
    tooltip: 'Add new item',
  },
};

export const MessageButton: ComponentStory = {
  args: {
    icon: <MessageSquare size={20} />,
    onClick: () => console.log('Message button clicked!'),
    tooltip: 'Send message',
    bgColor: 'bg-green-600',
    hoverBgColor: 'hover:bg-green-700',
  },
};

export const EditButton: ComponentStory = {
  args: {
    icon: <Edit3 size={20} />,
    onClick: () => console.log('Edit button clicked!'),
    tooltip: 'Edit item',
    bgColor: 'bg-orange-600',
    hoverBgColor: 'hover:bg-orange-700',
  },
};

export const SettingsButton: ComponentStory = {
  args: {
    icon: <Settings size={20} />,
    onClick: () => console.log('Settings button clicked!'),
    tooltip: 'Open settings',
    bgColor: 'bg-gray-600',
    hoverBgColor: 'hover:bg-gray-700',
  },
};

export const MultipleButtons: ComponentStory = {
  render: () => (
    <div className="flex flex-col gap-4 items-end">
      <FloatingActionButton
        icon={<Plus size={20} />}
        onClick={() => console.log('Add clicked!')}
        tooltip="Add new item"
      />
      <FloatingActionButton
        icon={<MessageSquare size={20} />}
        onClick={() => console.log('Message clicked!')}
        tooltip="Send message"
        bgColor="bg-green-600"
        hoverBgColor="hover:bg-green-700"
      />
      <FloatingActionButton
        icon={<Edit3 size={20} />}
        onClick={() => console.log('Edit clicked!')}
        tooltip="Edit item"
        bgColor="bg-orange-600"
        hoverBgColor="hover:bg-orange-700"
      />
      <FloatingActionButton
        icon={<Settings size={20} />}
        onClick={() => console.log('Settings clicked!')}
        tooltip="Open settings"
        bgColor="bg-gray-600"
        hoverBgColor="hover:bg-gray-700"
      />
    </div>
  ),
};