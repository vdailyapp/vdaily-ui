import type { Meta, StoryObj } from '@storybook/nextjs';
import { Typing } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Typing>;
type ComponentStory = StoryObj<typeof Typing>;

const meta: ComponentMeta = {
  title: 'UI/Typing',
  component: Typing,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    text: 'Hello, this is a typing animation!',
    speed: 100,
  },
};

export const FastTyping: ComponentStory = {
  args: {
    text: 'This types really fast!',
    speed: 50,
  },
};

export const SlowTyping: ComponentStory = {
  args: {
    text: 'This... types... very... slowly...',
    speed: 200,
  },
};

export const NoCursor: ComponentStory = {
  args: {
    text: 'This typing animation has no cursor.',
    cursor: false,
    speed: 80,
  },
};

export const MultiLine: ComponentStory = {
  args: {
    text: `This is a multi-line typing effect.
It works with line breaks.
Pretty cool, right?`,
    speed: 75,
  },
};

export const CodeExample: ComponentStory = {
  render: () => (
    <div className="rounded bg-gray-900 p-4 font-mono text-green-400">
      <Typing
        speed={60}
        text={`function helloWorld() {
          console.log("Hello, World!");
          return true;
        }`}
      />
    </div>
  ),
};
