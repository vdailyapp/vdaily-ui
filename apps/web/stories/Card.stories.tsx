import type { Meta, StoryObj } from '@storybook/nextjs';
import { Card } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Card>;
type ComponentStory = StoryObj<typeof Card>;

const meta: ComponentMeta = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    children: 'This is the card content.',
  },
};

export const WithTitle: ComponentStory = {
  args: {
    title: 'Card Title',
    children: 'This is the card content with a title.',
  },
};

export const WithFooter: ComponentStory = {
  args: {
    title: 'Card with Footer',
    children: 'This is the card content.',
    renderFooter: () => (
      <div className="flex justify-end">
        <button className="rounded bg-blue-500 px-4 py-2 text-white">Action</button>
      </div>
    ),
  },
};

export const SkyColor: ComponentStory = {
  args: {
    color: 'sky',
    title: 'Sky Card',
    children: 'This is a sky colored card.',
  },
};

export const GrayColor: ComponentStory = {
  args: {
    color: 'gray',
    title: 'Gray Card',
    children: 'This is a gray colored card.',
  },
};

export const AllColors: ComponentStory = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <Card color="white" title="White Card">
        This is a white card.
      </Card>
      <Card color="sky" title="Sky Card">
        This is a sky card.
      </Card>
      <Card color="gray" title="Gray Card">
        This is a gray card.
      </Card>
    </div>
  ),
};
