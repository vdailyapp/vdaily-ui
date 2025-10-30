````instructions
# VDaily UI Component Library - AI Coding Instructions

## Memory & Context Management

**IMPORTANT**: This project uses a memory system to track important decisions, patterns, and lessons learned.

### Memory Files
- **Location**: `.github/memory/memory.md`
- **Purpose**: Persistent storage of project-specific rules, decisions, and frequently encountered issues
- **Usage**:
  - **READ** memory.md at the start of complex tasks to understand project history
  - **UPDATE** memory.md when:
    - Solving a recurring bug or issue
    - Making architectural decisions
    - Discovering important patterns or anti-patterns
    - Implementing workarounds for library limitations
    - Learning project-specific conventions

### When to Update Memory

✅ **DO update memory when**:
- Fixing a bug that took significant debugging time
- Discovering a library quirk or limitation
- Making decisions about component architecture
- Finding solutions to TypeScript type issues
- Documenting performance optimizations
- Recording breaking changes or migration steps

❌ **DON'T update memory for**:
- Simple typo fixes
- Routine component additions that follow existing patterns
- Standard dependency updates
- Minor documentation changes

### Memory Update Pattern

When adding to memory, use this format:
```markdown
## [Category]

### [Issue/Decision Title]
**Date**: YYYY-MM-DD
**Context**: Brief description of the situation
**Solution**: What was done
**Rationale**: Why this approach was chosen
**References**: Relevant files, PRs, or commits
```

## Monorepo Architecture

This is a **Turborepo + pnpm** monorepo containing a React TypeScript component library and demo apps:

```
/packages/ui/         # @vdailyapp/ui - Main component library
/packages/utils/      # @vdailyapp/utils - Utility functions
/packages/config-*/   # Shared configs (eslint, prettier, tailwind, typescript)
/apps/web/           # Next.js demo app with Storybook
/apps/react/         # Vite demo app
```

**Key dependency pattern**: Apps consume packages via `workspace:*` in package.json

## Build System & Commands

### Critical Build Details

- **Bundler**: Rollup with dual output (CJS + ESM) configured in `packages/ui/rollup.config.mjs`
- **CSS**: Separate Tailwind build step outputs `dist/styles.css` consumed by apps
- **Package manager**: pnpm 8.15.6 (use `pnpm` not npm/yarn)
- **Node version**: >=18 required

### Essential Commands

```bash
# Root level (runs across all packages via Turbo)
pnpm build              # Build all packages
pnpm build:ui           # Build only @vdailyapp/ui and utils
pnpm dev                # Start all dev servers
pnpm storybook          # Run Storybook (in apps/web)

# In packages/ui/
pnpm build              # Production build (rimraf dist && rollup)
pnpm dev                # Watch mode with rollup
pnpm check-types        # TypeScript check without emit
pnpm test               # Run Vitest
pnpm sync:shadcn        # Sync component exports in index.ts

# Version management
./update_version.sh 1.0.19   # Updates ALL package.json versions
```

## Component Patterns

### 1. Compound Component Pattern (Primary)

Components with sub-components expose a namespace object. **This is the preferred pattern** for complex components:

```tsx
// In Kanban/index.ts
export const Kanban = {
  Board: KanbanBoard,
  Column: KanbanColumn,
  Card: KanbanCard,
};

// Usage
import { Kanban } from "@vdailyapp/ui";
<Kanban.Board columns={data} />;
```

**Examples**: `Kanban`, `Form.Field`, `Button.Submit`

### 2. Export All Pattern

Simpler components export everything from index:

```tsx
// In Input/index.tsx
export * from "./TextInput";
export * from "./FileInput";
// ... etc
```

### 3. Component File Structure

```
ComponentName/
├── ComponentName.tsx         # Main implementation
├── ComponentName.types.ts    # TypeScript definitions
├── SubComponent.tsx          # Related sub-components
├── utils.ts                  # Component-specific utilities
├── README.md                 # Documentation & examples
├── index.ts                  # Public API surface
```

**Always** export from `packages/ui/src/components/index.ts` to make components public.

## Form Architecture (react-hook-form + zod)

### Critical Implementation Details

```tsx
// Form component setup
<Form<FormData>
  validationSchema={zodSchema} // Use zodResolver internally
  onSubmit={(data) => {}}
  onError={(errors) => {}} // IMPORTANT: Properly passed to handleSubmit
  showDefaultButtons={false} // Hide default submit/clear buttons
  loading={isSubmitting} // Disables form with visual feedback
  disabled={!canEdit}
>
  <Field<FormData>
    name="email"
    label="Email"
    description="Helper text below input"
    tooltip="Shown on label hover"
    rules={{ required: true }} // Shows * indicator
  >
    <TextInput />
  </Field>
</Form>
```

### Key Patterns

- **Context**: `FormProvider` wraps all fields for nested access via `useFormContext()`
- **Validation**: Always use `zod` with `zodResolver(schema)`, NOT plain validation
- **Generic types**: `<T extends FieldValues>` for type-safe field names
- **Ref exposure**: Forms expose `UseFormReturn` via `useImperativeHandle`
- **Accessibility**: Uses semantic `<form>`, `<label htmlFor>`, `aria-invalid`, `aria-describedby`

### FileInput Special Case

```tsx
// CRITICAL: Separate effects to prevent infinite loops
useEffect(() => {
  onChange?.(multiple ? validFiles : validFiles[0] || null);
}, [files, multiple, onChange]);

useEffect(() => {
  if (clearOnUpload && files.length > 0) {
    // Cleanup logic
  }
}, [clearOnUpload, files, cleanupPreviews]);

// ALWAYS cleanup preview URLs
useEffect(() => {
  return () => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
  };
}, [previewUrls]);
```

## Advanced Components

### Drag & Drop (dnd-kit)

**Kanban** and **Dashboard** use `@dnd-kit/core` with sensors pattern:

```tsx
const sensors = useSensors(useSensor(PointerSensor), useSensor(TouchSensor));

<DndContext sensors={sensors} onDragEnd={handleDragEnd}>
  {/* Draggable content */}
</DndContext>;
```

### Grid Layouts (react-grid-layout)

**Dashboard** wraps `react-grid-layout` with WidthProvider:

```tsx
const ReactGridLayout = WidthProvider(RGL);
<ReactGridLayout layout={layout} onLayoutChange={onChange} />;
```

### FilterBuilder

Complex query builder with nested groups. See `FILTERBUILDER_IMPLEMENTATION.md` for full details.

- Supports 10+ operators (equals, contains, between, in, etc.)
- Recursive group nesting with `maxDepth` control
- Exports to clean JSON for API consumption

## Styling & UI Guidelines

- **Framework**: Tailwind CSS 3.x with custom config in `packages/config-tailwind`
- **Class utility**: Use `cn()` from `packages/ui/src/components/utils` (tailwind-merge wrapper)
- **Responsive**: Mobile-first with `sm:`, `md:`, `lg:` breakpoints
- **Spacing**: Consistent with `space-y-*`, `gap-*`, `p-*`, `m-*`
- **State variants**: `hover:`, `focus:`, `disabled:`, `aria-invalid:`

### Component Prop Conventions

```tsx
interface ComponentProps {
  className?: string; // Additional Tailwind classes
  disabled?: boolean; // Disable entire component
  loading?: boolean; // Show loading state
  children?: React.ReactNode;
}

// Extend base HTML props, omit conflicting ones
interface InputProps extends Omit<HTMLInputElement, "value" | "onChange"> {
  value?: CustomType;
  onChange?: (val: CustomType) => void;
}
```

## TypeScript Conventions

- **Strict mode**: All packages use strict TypeScript
- **Generics**: Use descriptive names like `<T extends FieldValues>` not `<T>`
- **JSDoc**: Document all public props, especially complex patterns
- **Types file**: Complex types in `ComponentName.types.ts`
- **No `any`**: Use `unknown` or proper types (e.g., `ZodSchema<T>` not `any`)

## Testing Strategy

- **Test runner**: Vitest configured in `packages/ui/vitest.config.ts`
- **Testing library**: `@testing-library/react` with `@testing-library/jest-dom`
- **Current state**: Minimal tests (see `apps/web/tests/utils/add.test.ts` for example)
- **Run tests**: `pnpm test` in packages/ui

## Storybook Integration

- **Location**: `apps/web/stories/`
- **Pattern**: One story file per component (e.g., `Form.stories.tsx`)
- **Meta structure**:

```tsx
const meta: Meta<typeof Component> = {
  title: "UI/ComponentName",
  component: Component,
  tags: ["autodocs"],
};
```

- **Run**: `pnpm storybook` from root or `apps/web`

## Publishing & Versioning

- **Registry**: Dual publish to GitLab Package Registry + GitHub Packages
- **CI/CD**: Triggered on git tags (e.g., `git tag v1.0.19 && git push --tags`)
- **Version sync**: Use `./update_version.sh X.Y.Z` to update all packages atomically
- **Current version**: Check root `package.json` (currently 1.0.18)

## Common Pitfalls & Solutions

1. **Infinite re-renders**: Separate `useEffect` hooks by concern, check dependency arrays
2. **Missing in build**: New components MUST be exported in `packages/ui/src/components/index.ts`
3. **Tailwind not working**: Apps must use `transpilePackages: ['@vdailyapp/ui']` in next.config.js
4. **Type errors**: Run `pnpm check-types` in packages/ui before committing
5. **Memory leaks**: Always cleanup in `useEffect` return (URLs, timers, subscriptions)
````
