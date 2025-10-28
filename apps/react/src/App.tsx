import "./App.css";
import { useState } from "react";
import {
  MarkdownEditor,
  CommandPalette,
  useCommandPalette,
} from "@vdailyapp/ui";
import { Home, FileText, Settings, Search } from "lucide-react";

import "@vdailyapp/ui/styles.css";

const SAMPLE_MARKDOWN = `# Sample Markdown

This is sample content loaded from the command palette!`;

function App() {
  const { open, setOpen } = useCommandPalette();
  const [markdown, setMarkdown] = useState(`# Welcome to Markdown Editor

This is a **powerful** markdown editor with live preview!

## Features

- Syntax highlighting
- Live preview
- Support for GitHub Flavored Markdown (GFM)
- Easy to use

### Code Example

\`\`\`javascript
function hello() {
  console.log("Hello, World!");
}
\`\`\`

### Lists

1. First item
2. Second item
3. Third item

- Bullet point
- Another bullet
- [ ] Task item
- [x] Completed task

### Links and Images

[Visit GitHub](https://github.com)

> This is a blockquote
> It can span multiple lines
`);

  return (
    <div className="w-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Markdown Editor Demo</h1>
      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>Try the Command Palette!</strong> Press{" "}
          <kbd className="px-2 py-1 bg-white border border-gray-300 rounded">
            Cmd+K
          </kbd>{" "}
          (Mac) or{" "}
          <kbd className="px-2 py-1 bg-white border border-gray-300 rounded">
            Ctrl+K
          </kbd>{" "}
          (Windows/Linux) to open the command palette.
        </p>
      </div>
      <div className="mb-8">
        <MarkdownEditor
          value={markdown}
          onChange={setMarkdown}
          height="600px"
          showPreview={true}
          darkTheme={true}
        />
      </div>

      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        shortcut="⌘K"
        groups={[
          {
            heading: "Navigation",
            actions: [
              {
                id: "home",
                label: "Go to Home",
                icon: <Home className="h-4 w-4" />,
                onSelect: () => alert("Navigate to Home"),
                shortcut: "⌘H",
              },
              {
                id: "docs",
                label: "Go to Documentation",
                icon: <FileText className="h-4 w-4" />,
                onSelect: () => alert("Navigate to Documentation"),
                shortcut: "⌘D",
              },
            ],
          },
          {
            heading: "Actions",
            actions: [
              {
                id: "search",
                label: "Search",
                icon: <Search className="h-4 w-4" />,
                onSelect: () => alert("Open Search"),
                shortcut: "⌘S",
              },
              {
                id: "settings",
                label: "Open Settings",
                icon: <Settings className="h-4 w-4" />,
                onSelect: () => alert("Open Settings"),
                shortcut: "⌘,",
              },
            ],
          },
          {
            heading: "Editor",
            actions: [
              {
                id: "clear",
                label: "Clear Editor",
                onSelect: () => setMarkdown(""),
                keywords: ["clear", "delete", "remove", "reset"],
              },
              {
                id: "sample",
                label: "Load Sample Content",
                onSelect: () => setMarkdown(SAMPLE_MARKDOWN),
              },
            ],
          },
        ]}
      />
    </div>
  );
}

export default App;
