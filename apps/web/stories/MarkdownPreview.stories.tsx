import type { Meta, StoryObj } from '@storybook/nextjs';

import { MarkdownPreview } from '@vdailyapp/ui';

type ComponentMeta = Meta<typeof MarkdownPreview>;
type ComponentStory = StoryObj<typeof MarkdownPreview>;

const meta: ComponentMeta = {
  title: 'UI/MarkdownPreview',
  component: MarkdownPreview,
  tags: ['autodocs'],
};

export default meta;

const basicMarkdown = `# Hello World

This is a **bold** text and this is *italic* text.

## Features

- Support for lists
- GitHub Flavored Markdown
- Code blocks
- And more!

\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`
`;

const gfmMarkdown = `# GitHub Flavored Markdown

## Task Lists

- [x] Completed task
- [ ] Incomplete task
- [ ] Another task

## Tables

| Feature | Supported |
|---------|-----------|
| Tables | ✓ |
| Strikethrough | ✓ |
| Task lists | ✓ |

## Strikethrough

~~This text is crossed out~~

## Links

Check out [GitHub](https://github.com)!
`;

const advancedMarkdown = `# Advanced Markdown Example

## Blockquotes

> This is a blockquote.
> It can span multiple lines.

## Nested Lists

1. First item
   - Nested item 1
   - Nested item 2
2. Second item
   - Another nested item

## Images

![Placeholder](https://via.placeholder.com/300x200)

## Inline Code

Use \`npm install\` to install dependencies.

## Horizontal Rule

---

## Headings

# H1 Heading
## H2 Heading
### H3 Heading
`;

export const Default: ComponentStory = {
  args: {
    value: basicMarkdown,
  },
};

export const WithGitHubFlavoredMarkdown: ComponentStory = {
  args: {
    value: gfmMarkdown,
  },
};

export const Advanced: ComponentStory = {
  args: {
    value: advancedMarkdown,
  },
};

export const WithoutGFM: ComponentStory = {
  args: {
    value: gfmMarkdown,
    enableGFM: false,
  },
};

export const WithCustomClassName: ComponentStory = {
  args: {
    value: '# Styled Markdown\n\nThis has custom styling.',
    className: 'bg-gray-50 p-4 rounded-lg',
  },
};

export const LongContent: ComponentStory = {
  args: {
    value: `# Long Content Example

${Array.from({ length: 10 }, (_, i) => `
## Section ${i + 1}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

\`\`\`typescript
function example${i + 1}() {
  console.log('Section ${i + 1}');
}
\`\`\`
`).join('\n')}`,
  },
};
