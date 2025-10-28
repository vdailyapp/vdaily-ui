import type { Meta, StoryObj } from '@storybook/nextjs';

import { Image } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Image>;
type ComponentStory = StoryObj<typeof Image>;

const meta: ComponentMeta = {
  title: 'UI/Image',
  component: Image,
  tags: ['autodocs'],
};

export default meta;

export const Default: ComponentStory = {
  args: {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    alt: 'Beautiful landscape',
    width: 300,
    height: 200,
  },
};

export const WithPreview: ComponentStory = {
  args: {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    alt: 'Beautiful landscape with preview',
    width: 300,
    height: 200,
    isPreview: true,
  },
};

export const WithFallback: ComponentStory = {
  args: {
    src: 'invalid-image-url',
    alt: 'Image with fallback',
    width: 300,
    height: 200,
    fallback: (
      <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-600">
        Failed to load image
      </div>
    ),
  },
};

export const ResponsiveImages: ComponentStory = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Image
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=60"
        alt="Image 1"
        className="h-48 w-full rounded object-cover"
      />
      <Image
        src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=60"
        alt="Image 2"
        className="h-48 w-full rounded object-cover"
        isPreview
      />
      <Image
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=60"
        alt="Image 3"
        className="h-48 w-full rounded object-cover"
      />
    </div>
  ),
};
