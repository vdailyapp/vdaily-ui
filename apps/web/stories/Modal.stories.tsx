import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Modal } from '@vdailyapp/ui';

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Modal>;

const Template = (args) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => setIsOpen((prev) => !prev);

  return (
    <div>
      <Button onClick={toggleModal}>Open Modal</Button>
      <Modal {...args} title="Example modal" isOpen={isOpen} onClose={toggleModal}>
        <p>Hello</p>
      </Modal>
    </div>
  );
};

export const Default: Story = {
  args: {
    isOpen: true,
    onClose: () => alert('Modal closed'),
    children: 'This is a modal content',
  },
  render: Template,
};
