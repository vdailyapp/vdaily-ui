---
description: Generate an storybook story for the given React component or hook.
---

# VDaily UI Storybook Prompt

## Purpose

This prompt provides comprehensive guidelines for creating Storybook stories for the VDaily UI component library. Follow these patterns to maintain consistency across all component stories.

---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

---

## Project Context

- **Monorepo**: Turborepo + pnpm workspace
- **Component Library**: `@vdailyapp/ui` (packages/ui/)
- **Storybook Location**: `apps/web/stories/`
- **Storybook Version**: 9.1.15
- **Framework**: Next.js adapter (`@storybook/nextjs`)
- **Port**: 6006
- **Run Command**: `pnpm storybook` (from root or apps/web)

---

## File Structure

```
apps/web/stories/
├── ComponentName.stories.tsx    # One story file per component
└── ...
```

### Story File Naming Convention

- Use PascalCase: `ComponentName.stories.tsx`
- Match the component name exactly
- For compound components: Use the parent name (e.g., `Form.stories.tsx`, `Kanban.stories.tsx`)

---

## Standard Story Template

### 1. Import Statements

```tsx
import type { Meta, StoryObj } from "@storybook/nextjs";
import { ComponentName } from "@vdailyapp/ui";
import { useState } from "react"; // Only if needed for interactive stories

// Import related components if needed
// Import types if needed (e.g., for complex components like FilterBuilder, Kanban)

type ComponentMeta = Meta<typeof ComponentName>;
type ComponentStory = StoryObj<typeof ComponentName>;
```

**Key Points:**

- Always import types from `@storybook/nextjs` (NOT `@storybook/react`)
- Import components from `@vdailyapp/ui` package
- Define type aliases for better readability
- Import `useState` or other React hooks only when needed for interactive examples

### 2. Meta Configuration

```tsx
const meta: ComponentMeta = {
  title: "UI/ComponentName",
  component: ComponentName,
  tags: ["autodocs"],
  parameters: {
    layout: "padded", // or 'centered', 'fullscreen'
  },
};

export default meta;
```

**Key Points:**

- Title pattern: `'UI/ComponentName'` (creates proper navigation structure)
- Always include `tags: ['autodocs']` for automatic documentation
- Use layout parameters:
  - `'padded'`: Default, adds padding around the component
  - `'centered'`: Centers the component in the canvas
  - `'fullscreen'`: No padding, full viewport (for Dashboard, Kanban)

### 3. Story Exports

**Basic Story (Simple Props):**

```tsx
export const Default: ComponentStory = {
  args: {
    children: "Button Text",
    variant: "primary",
    size: "md",
  },
};
```

**Render Function Story (Complex Logic):**

```tsx
export const Interactive: ComponentStory = {
  render: () => {
    const [value, setValue] = useState("");

    return <ComponentName value={value} onChange={setValue} />;
  },
};
```

**Render with Args:**

```tsx
export const WithCustomRender: ComponentStory = {
  args: {
    variant: "primary",
  },
  render: (args) => (
    <div className="space-y-4">
      <ComponentName {...args} />
      <p>Additional context</p>
    </div>
  ),
};
```

---

## Story Patterns by Component Type

### Simple Components (Button, Badge, Icon)

Use **args-based stories** for simple prop variations:

```tsx
export const Primary: ComponentStory = {
  args: {
    children: "Primary Button",
    variant: "primary",
  },
};

export const Secondary: ComponentStory = {
  args: {
    children: "Secondary Button",
    variant: "secondary",
  },
};

export const Sizes: ComponentStory = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
```

### Form Components (Form, Input, Field)

Use **render functions** with state management and validation:

```tsx
const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Min 8 characters"),
});

type FormData = z.infer<typeof schema>;

export const WithValidation: ComponentStory = {
  render: () => (
    <Form<FormData>
      validationSchema={schema}
      onSubmit={(data) => console.log("Submitted:", data)}
      onError={(errors) => console.log("Errors:", errors)}
      className="max-w-md"
    >
      <Field<FormData>
        name="email"
        label="Email"
        description="Your email address"
        tooltip="We'll never share your email"
        rules={{ required: true }}
      >
        <TextInput type="email" placeholder="you@example.com" />
      </Field>

      <Field<FormData>
        name="password"
        label="Password"
        rules={{ required: true }}
      >
        <TextInput type="password" placeholder="********" />
      </Field>
    </Form>
  ),
};

export const LoadingState: ComponentStory = {
  render: () => {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (data: any) => {
      setLoading(true);
      setTimeout(() => setLoading(false), 2000);
    };

    return (
      <Form onSubmit={handleSubmit} loading={loading} className="max-w-md">
        {/* Fields */}
      </Form>
    );
  },
};
```

### Complex/Interactive Components (Kanban, Dashboard, FilterBuilder)

Provide **multiple stories** showing different use cases:

```tsx
// 1. Default/Simple example
export const Default: ComponentStory = {
  args: {
    columns: sampleData,
  },
};

// 2. Interactive with state
export const Interactive: ComponentStory = {
  render: () => {
    const [columns, setColumns] = useState(initialData);

    const handleCardMove = (event: CardMoveEvent) => {
      console.log("Card moved:", event);
      // State updates handled by component
    };

    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <Kanban.Board columns={columns} onCardMove={handleCardMove} />
      </div>
    );
  },
};

// 3. Custom rendering
export const CustomCards: ComponentStory = {
  render: () => (
    <Kanban.Board
      columns={data}
      renderCard={(card) => (
        <div className="space-y-2">
          <h4 className="font-semibold">{card.title}</h4>
          <p className="text-xs text-gray-600">{card.description}</p>
          {/* Custom badges, tags, etc. */}
        </div>
      )}
    />
  ),
};

// 4. Real-world example
export const BugTracker: ComponentStory = {
  render: () => (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="mb-4 text-2xl font-bold">Bug Tracker</h2>
      <Kanban.Board
        columns={bugTrackerData}
        renderCard={(card) => <div>{/* Realistic bug card UI */}</div>}
      />
    </div>
  ),
};

// 5. Edge cases
export const EmptyBoard: ComponentStory = {
  args: {
    columns: emptyColumns,
  },
};

export const WithMaxLimits: ComponentStory = {
  args: {
    columns: columnsWithLimits,
  },
};

export const Disabled: ComponentStory = {
  args: {
    columns: sampleData,
    disabled: true,
  },
};
```

### Components with Output (FilterBuilder, Query Builders)

Show **generated output** in a separate panel:

```tsx
export const Default: ComponentStory = {
  render: () => {
    const [query, setQuery] = useState<any>();

    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h3 className="mb-4 text-lg font-semibold">Filter Builder</h3>
          <FilterBuilder fields={fields} onChange={setQuery} />
        </div>

        {query && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h4 className="mb-2 font-semibold">Generated Query:</h4>
            <pre className="overflow-auto rounded bg-gray-800 p-3 text-xs text-white">
              {JSON.stringify(exportFilterQuery(query), null, 2)}
            </pre>
          </div>
        )}
      </div>
    );
  },
};
```

---

## Essential Story Types to Include

For every component, consider creating these story types:

1. **Default**: Basic usage with default props
2. **Variants**: All available variants (primary, secondary, etc.)
3. **Sizes**: All available sizes (sm, md, lg)
4. **States**: Loading, disabled, error, success
5. **Interactive**: With state management and user interaction
6. **Custom Rendering**: Using render props or custom children
7. **Real-World Example**: Practical use case with realistic data
8. **Edge Cases**: Empty states, max limits, overflow scenarios
9. **With Context**: If component uses context (forms, themes)

---

## Styling Guidelines

### Layout Wrappers

```tsx
// For components needing space
<div className="space-y-4">
  {/* Components */}
</div>

// For full-screen components
<div className="min-h-screen bg-gray-100 p-8">
  <div className="mx-auto max-w-7xl">
    {/* Component */}
  </div>
</div>

// For cards/panels
<div className="rounded-lg border border-gray-200 p-4">
  {/* Component */}
</div>

// For output displays
<div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
  <pre className="overflow-auto rounded bg-gray-800 p-3 text-xs text-white">
    {/* JSON output */}
  </pre>
</div>
```

### Tailwind Classes

- Use semantic spacing: `space-y-4`, `gap-4`, `p-4`, `mb-4`
- Use border utilities: `border`, `border-gray-200`, `rounded-lg`
- Use background colors: `bg-gray-50`, `bg-gray-100`, `bg-white`
- Use text utilities: `text-lg`, `font-semibold`, `text-gray-600`

---

## Data Preparation

### Sample Data Pattern

```tsx
// Define sample data at the top of the file, after imports
const sampleFields: FilterField[] = [
  { name: "name", label: "Name", type: "string" },
  { name: "age", label: "Age", type: "number" },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
];

const sampleKanbanColumns: KanbanColumn[] = [
  {
    id: "todo",
    title: "📝 To Do",
    cards: [
      { id: "1", title: "Task 1", description: "Description 1" },
      { id: "2", title: "Task 2", description: "Description 2" },
    ],
    color: "#3B82F6",
  },
  // ... more columns
];
```

### Types Import

```tsx
// Import component-specific types
import {
  ComponentName,
  ComponentProps,
  EventType,
  DataType,
} from "@vdailyapp/ui";
```

---

## Best Practices

### 1. Story Naming

- Use descriptive names: `Default`, `Primary`, `WithValidation`, `Interactive`
- Use PascalCase for export names
- Be specific: `WithLoadingState` not `Loading`

### 2. Console Logging

- Always log important events: `console.log('Form submitted:', data)`
- Helps users understand component behavior in Storybook
- Use descriptive messages

### 3. User Feedback

- Add explanatory text above components:
  ```tsx
  <p className="mb-4 text-sm text-gray-600">
    Drag and drop cards between columns. Click on cards to see details.
  </p>
  ```

### 4. Realistic Data

- Use realistic data, not "foo", "bar", "baz"
- Show practical use cases: User Dashboard, Bug Tracker, Employee Filter
- Include edge cases: empty states, max limits, long text

### 5. State Management

- Use `useState` for interactive examples
- Show both controlled and uncontrolled usage
- Demonstrate callbacks: `onChange`, `onSubmit`, `onError`, etc.

### 6. Comments

- Add comments for complex logic
- Explain non-obvious patterns
- Document any workarounds

### 7. Accessibility

- Use semantic HTML in examples
- Include proper labels and descriptions
- Show accessible patterns

---

## Common Patterns

### Compound Components

```tsx
// For components like Kanban, Form
import { Kanban } from "@vdailyapp/ui";

<Kanban.Board columns={data}>
  <Kanban.Column id="todo" title="To Do">
    <Kanban.Card id="1" title="Task 1" />
  </Kanban.Column>
</Kanban.Board>;
```

### With Zod Validation

```tsx
import { z } from "zod";

const schema = z.object({
  field: z.string().min(2, "Min 2 characters"),
});

type FormData = z.infer<typeof schema>;

<Form<FormData> validationSchema={schema}>
  <Field<FormData> name="field" label="Field">
    <TextInput />
  </Field>
</Form>;
```

### With Event Handlers

```tsx
const handleSubmit = (data: any) => {
  console.log("Submitted:", data);
  // Show alert or update state
};

const handleError = (errors: any) => {
  console.error("Validation errors:", errors);
};

<Component onSubmit={handleSubmit} onError={handleError} />;
```

### With Loading States

```tsx
const [loading, setLoading] = useState(false);

const handleAction = async () => {
  setLoading(true);
  await simulateApiCall();
  setLoading(false);
};

<Component loading={loading} onAction={handleAction} />;
```

---

## Checklist

Before submitting a story, verify:

- [ ] Imports use `@storybook/nextjs` not `@storybook/react`
- [ ] Component imported from `@vdailyapp/ui`
- [ ] Meta configuration includes `title`, `component`, `tags: ['autodocs']`
- [ ] Default story is exported
- [ ] Multiple variants/states are shown
- [ ] Interactive examples use `useState` when needed
- [ ] Event handlers log to console
- [ ] Realistic sample data is used
- [ ] Tailwind classes follow project conventions
- [ ] Story names are descriptive and in PascalCase
- [ ] Complex components show custom rendering examples
- [ ] Edge cases are covered (empty, disabled, loading)
- [ ] Layout parameters are set appropriately
- [ ] Comments explain non-obvious patterns

---

## Running Storybook

```bash
# From project root
pnpm storybook

# From apps/web
cd apps/web
pnpm storybook

# Build static version
pnpm build-storybook
```

Storybook runs at: `http://localhost:6006`

---

## Troubleshooting

### Component Not Found

- Ensure component is exported in `packages/ui/src/components/index.ts`
- Check import path is `@vdailyapp/ui` not relative path
- Run `pnpm build:ui` to rebuild the library

### Styles Not Applied

- Verify `@vdailyapp/ui/styles.css` is imported in `preview.ts`
- Check component uses Tailwind classes correctly
- Ensure `transpilePackages: ['@vdailyapp/ui']` in next.config.js

### TypeScript Errors

- Run `pnpm check-types` in packages/ui
- Ensure proper generic types: `Form<FormData>`, `Field<FormData>`
- Import types from component exports

### Hot Reload Not Working

- Restart Storybook
- Clear `.next` and `storybook-static` folders
- Rebuild packages: `pnpm build:ui`

---

## Examples Reference

See existing stories for reference:

- **Simple**: `Button.stories.tsx`, `Badge.stories.tsx`
- **Forms**: `Form.stories.tsx`, `FormSchema.stories.tsx`
- **Complex**: `Kanban.stories.tsx`, `Dashboard.stories.tsx`, `FilterBuilder.stories.tsx`
- **Interactive**: `Chat.stories.tsx`, `Flow.stories.tsx`

---

## Action Items

When creating a new story:

1. Create `ComponentName.stories.tsx` in `apps/web/stories/`
2. Follow the standard template above
3. Include at least: Default, Interactive, and Edge Cases stories
4. Add realistic sample data
5. Test in Storybook (`pnpm storybook`)
6. Verify all interactions work correctly
7. Check console logs show expected output
8. Ensure proper TypeScript types throughout
