import type { Meta, StoryObj } from '@storybook/nextjs';

import { Dropdown } from '@vdailyapp/ui';
import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Dropdown>;
type ComponentStory = StoryObj<typeof Dropdown>;

const meta: ComponentMeta = {
  title: 'UI/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    renderLabel: () => <Button>Open Dropdown</Button>,
    renderContent: () => (
      <div className="p-4 min-w-[200px]">
        <div className="flex flex-col gap-2">
          <button className="text-left p-2 hover:bg-gray-100 rounded">Option 1</button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">Option 2</button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">Option 3</button>
        </div>
      </div>
    ),
  },
};

export const RightAligned: ComponentStory = {
  args: {
    position: 'right',
    renderLabel: () => <Button>Right Aligned</Button>,
    renderContent: () => (
      <div className="p-4 min-w-[200px]">
        <div className="flex flex-col gap-2">
          <button className="text-left p-2 hover:bg-gray-100 rounded">Profile</button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">Settings</button>
          <button className="text-left p-2 hover:bg-gray-100 rounded">Logout</button>
        </div>
      </div>
    ),
  },
};

export const WithComplexContent: ComponentStory = {
  args: {
    renderLabel: () => <div className="p-2 bg-gray-200 rounded cursor-pointer">Complex Menu</div>,
    renderContent: () => (
      <div className="p-4 min-w-[250px]">
        <h3 className="font-bold mb-2">Menu Title</h3>
        <div className="flex flex-col gap-2">
          <div className="p-2 hover:bg-gray-100 rounded">
            <strong>Item 1</strong>
            <p className="text-sm text-gray-600">Description for item 1</p>
          </div>
          <div className="p-2 hover:bg-gray-100 rounded">
            <strong>Item 2</strong>
            <p className="text-sm text-gray-600">Description for item 2</p>
          </div>
          <hr />
          <button className="text-left p-2 hover:bg-gray-100 rounded text-red-600">
            Delete
          </button>
        </div>
      </div>
    ),
  },
};