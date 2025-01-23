import type { Meta, StoryObj } from '@storybook/react';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
export * from './file';
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ComponentStoryConfig<T> = {
  title: string;
  tags?: string[];
  args?: Partial<T>;
};

export function createStory<T>(Component: React.ComponentType<T>, config: ComponentStoryConfig<T>) {
  const { title, tags = [], args } = config;

  const meta: Meta<typeof Component> = {
    title,
    component: Component,
    tags: ['autodocs', ...tags],
  };

  type Story = StoryObj<typeof Component>;

  const Default: Story = {
    args,
  };

  return { meta, Default };
}
