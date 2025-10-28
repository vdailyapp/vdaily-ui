import "./App.css";
import { useState } from "react";
import {
  MarkdownEditor,
} from "@vdailyapp/ui";

import "@vdailyapp/ui/styles.css";

function App() {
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
      <div className="mb-8">
        <MarkdownEditor
          value={markdown}
          onChange={setMarkdown}
          height="600px"
          showPreview={true}
          darkTheme={true}
        />
      </div>
    </div>
  );
}

export default App;
