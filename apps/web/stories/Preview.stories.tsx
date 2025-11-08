import type { Meta, StoryObj } from '@storybook/nextjs';

import { Preview } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof Preview>;
type ComponentStory = StoryObj<typeof Preview>;

const meta: ComponentMeta = {
  title: 'UI/Preview',
  component: Preview,
  tags: ['autodocs'],
  argTypes: {
    showControls: {
      control: 'boolean',
      description: 'Whether to show preview controls',
      defaultValue: true,
    },
  },
};

export default meta;

// Create mock files for different types
const createMockFile = (name: string, type: string, content: string = '') => {
  return new File([content], name, { type });
};

export const TextFile: ComponentStory = {
  args: {
    file: createMockFile('document.txt', 'text/plain', 'This is a sample text file content.\nIt supports multiple lines.\nAnd can be edited!'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const JSONFile: ComponentStory = {
  args: {
    file: createMockFile('data.json', 'application/json', '{\n  "name": "Example",\n  "version": "1.0.0",\n  "description": "Sample JSON file"\n}'),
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

export const WordDocument: ComponentStory = {
  args: {
    file: createMockFile('document.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const ExcelSpreadsheet: ComponentStory = {
  args: {
    file: createMockFile('spreadsheet.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const PowerPointPresentation: ComponentStory = {
  args: {
    file: createMockFile('presentation.pptx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const UnsupportedFile: ComponentStory = {
  args: {
    file: createMockFile('archive.zip', 'application/zip'),
    onChange: (file) => console.log('File changed:', file.name),
  },
};

export const WithoutControls: ComponentStory = {
  args: {
    file: createMockFile('document.txt', 'text/plain', 'This preview has controls disabled.'),
    showControls: false,
  },
};