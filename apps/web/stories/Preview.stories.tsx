import type { Meta, StoryObj } from '@storybook/nextjs';

import { Preview } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Preview>;
type ComponentStory = StoryObj<typeof Preview>;

const meta: ComponentMeta = {
  title: 'UI/Preview',
  component: Preview,
  tags: ['autodocs'],
};

export default meta;

// Create mock files for different types
const createMockFile = (name: string, type: string, content: string = '') => {
  return new File([content], name, { type });
};

export const TextFile: ComponentStory = {
  args: {
    file: createMockFile('document.txt', 'text/plain', 'This is a sample text file content.'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const ImageFile: ComponentStory = {
  args: {
    file: createMockFile('image.jpg', 'image/jpeg'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const AudioFile: ComponentStory = {
  args: {
    file: createMockFile('audio.mp3', 'audio/mpeg'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const VideoFile: ComponentStory = {
  args: {
    file: createMockFile('video.mp4', 'video/mp4'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const PDFFile: ComponentStory = {
  args: {
    file: createMockFile('document.pdf', 'application/pdf'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};
