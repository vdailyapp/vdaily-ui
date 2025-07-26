import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown, Icon } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Dropdown>;
type ComponentStory = StoryObj<typeof Dropdown>;

// Define metadata for the story
const meta: ComponentMeta = {
  title: 'UI/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
};

export default meta;

// Define a primary story for the Dropdown component
const PrimaryTemplate = (args) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className='w-full h-[500px]'>
      <Dropdown
        {...args}
        renderLabel={() => <Icon name="Menu" />}
        renderContent={() => (
          <ul className="py-2">
            <li>Option 1</li>
            <li>Option 2</li>
            <li>Option 3</li>
          </ul>
        )}
      />
    </div>
  );
};

export const Primary: ComponentStory = {
  render: PrimaryTemplate,
};
