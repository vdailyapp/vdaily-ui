import type { Meta, StoryObj } from '@storybook/react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '.';

type ComponentMeta = Meta<typeof Dialog>;
type ComponentStory = StoryObj<typeof Dialog>;

const meta: ComponentMeta = {
  title: 'UI/Dialog',
  component: Dialog,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">Open Dialog</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>This is a dialog description.</DialogDescription>
        </DialogHeader>
        <p>This is the dialog content area.</p>
        <DialogFooter>
          <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded mr-2">Cancel</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const WithoutFooter: ComponentStory = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button className="px-4 py-2 bg-green-500 text-white rounded">Open Simple Dialog</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Simple Dialog</DialogTitle>
          <DialogDescription>This dialog has no footer.</DialogDescription>
        </DialogHeader>
        <p>This is a simple dialog with just content.</p>
      </DialogContent>
    </Dialog>
  ),
};