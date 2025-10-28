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
      <div className="min-w-[200px] p-4">
        <div className="flex flex-col gap-2">
          <button className="rounded p-2 text-left hover:bg-gray-100">Option 1</button>
          <button className="rounded p-2 text-left hover:bg-gray-100">Option 2</button>
          <button className="rounded p-2 text-left hover:bg-gray-100">Option 3</button>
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
      <div className="min-w-[200px] p-4">
        <div className="flex flex-col gap-2">
          <button className="rounded p-2 text-left hover:bg-gray-100">Profile</button>
          <button className="rounded p-2 text-left hover:bg-gray-100">Settings</button>
          <button className="rounded p-2 text-left hover:bg-gray-100">Logout</button>
        </div>
      </div>
    ),
  },
};

export const WithComplexContent: ComponentStory = {
  args: {
    renderLabel: () => <div className="cursor-pointer rounded bg-gray-200 p-2">Complex Menu</div>,
    renderContent: () => (
      <div className="min-w-[250px] p-4">
        <h3 className="mb-2 font-bold">Menu Title</h3>
        <div className="flex flex-col gap-2">
          <div className="rounded p-2 hover:bg-gray-100">
            <strong>Item 1</strong>
            <p className="text-sm text-gray-600">Description for item 1</p>
          </div>
          <div className="rounded p-2 hover:bg-gray-100">
            <strong>Item 2</strong>
            <p className="text-sm text-gray-600">Description for item 2</p>
          </div>
          <hr />
          <button className="rounded p-2 text-left text-red-600 hover:bg-gray-100">Delete</button>
        </div>
      </div>
    ),
  },
};
