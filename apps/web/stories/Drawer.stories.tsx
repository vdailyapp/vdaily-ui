import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';

import { Drawer } from '@vdailyapp/ui';
import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Drawer>;
type ComponentStory = StoryObj<typeof Drawer>;

const meta: ComponentMeta = {
  title: 'UI/Drawer',
  component: Drawer,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Drawer</Button>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Basic Drawer"
        >
          <div className="space-y-4">
            <p>This is the drawer content.</p>
            <p>You can put any content here.</p>
          </div>
        </Drawer>
      </div>
    );
  },
};

export const LeftPlacement: ComponentStory = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Left Drawer</Button>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Left Drawer"
          placement="left"
        >
          <div className="space-y-4">
            <p>This drawer opens from the left side.</p>
          </div>
        </Drawer>
      </div>
    );
  },
};

export const LargeDrawer: ComponentStory = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Large Drawer</Button>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Large Drawer"
          width={800}
        >
          <div className="space-y-4">
            <p>This is a larger drawer with more content space.</p>
            {Array.from({ length: 10 }, (_, i) => (
              <p key={i}>Content item {i + 1}</p>
            ))}
          </div>
        </Drawer>
      </div>
    );
  },
};