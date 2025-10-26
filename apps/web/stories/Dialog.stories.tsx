import type { Meta, StoryObj } from '@storybook/nextjs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@vdailyapp/ui';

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
        <button className="rounded bg-blue-500 px-4 py-2 text-white">Open Dialog</button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>This is a dialog description.</DialogDescription>
        </DialogHeader>
        <p>This is the dialog content area.</p>
        <DialogFooter>
          <button className="mr-2 rounded bg-gray-300 px-4 py-2 text-gray-700">Cancel</button>
          <button className="rounded bg-blue-500 px-4 py-2 text-white">Save</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const WithoutFooter: ComponentStory = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <button className="rounded bg-green-500 px-4 py-2 text-white">Open Simple Dialog</button>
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
