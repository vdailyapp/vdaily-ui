import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';

import { Modal } from '@vdailyapp/ui';
import { Button } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Modal>;
type ComponentStory = StoryObj<typeof Modal>;

const meta: ComponentMeta = {
  title: 'UI/Modal',
  component: Modal,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Modal Title"
        >
          <div className="p-4">
            <p>This is the modal content. You can put any content here.</p>
            <p>The modal is scrollable if the content is too long.</p>
          </div>
        </Modal>
      </div>
    );
  },
};

export const WithLongContent: ComponentStory = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Open Modal with Long Content</Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Long Content Modal"
        >
          <div className="p-4">
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i} className="mb-4">
                This is paragraph {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            ))}
          </div>
        </Modal>
      </div>
    );
  },
};