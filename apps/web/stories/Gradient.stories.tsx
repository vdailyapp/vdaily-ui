import type { Meta, StoryObj } from '@storybook/nextjs';

import { Gradient } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Gradient>;
type ComponentStory = StoryObj<typeof Gradient>;

const meta: ComponentMeta = {
  title: 'UI/Gradient',
  component: Gradient,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    from: '#3b82f6',
    to: '#1d4ed8',
    children: (
      <div className="p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Gradient Background</h2>
        <p>This content is displayed over a gradient.</p>
      </div>
    ),
  },
};

export const VerticalGradient: ComponentStory = {
  args: {
    from: '#f59e0b',
    to: '#dc2626',
    direction: 'to bottom',
    children: (
      <div className="p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Vertical Gradient</h2>
        <p>From top to bottom gradient.</p>
      </div>
    ),
  },
};

export const DiagonalGradient: ComponentStory = {
  args: {
    from: '#10b981',
    to: '#059669',
    direction: '45deg',
    children: (
      <div className="p-8 text-center text-white">
        <h2 className="text-2xl font-bold">Diagonal Gradient</h2>
        <p>45-degree angle gradient.</p>
      </div>
    ),
  },
};

export const MultipleGradients: ComponentStory = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <Gradient from="#3b82f6" to="#1d4ed8" className="p-4 text-center text-white">
        Blue Gradient
      </Gradient>
      <Gradient from="#f59e0b" to="#dc2626" className="p-4 text-center text-white">
        Orange to Red
      </Gradient>
      <Gradient
        from="#10b981"
        to="#059669"
        direction="to bottom"
        className="p-4 text-center text-white"
      >
        Green Vertical
      </Gradient>
      <Gradient
        from="#8b5cf6"
        to="#7c3aed"
        direction="45deg"
        className="p-4 text-center text-white"
      >
        Purple Diagonal
      </Gradient>
    </div>
  ),
};
