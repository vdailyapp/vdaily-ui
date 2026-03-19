# VDaily UI - Project Memory

> This file tracks important decisions, recurring issues, and lessons learned during development.
> AI assistants should read this file before major changes and update it when discovering important patterns.

---

## Architecture Decisions

### Monorepo Structure Choice

**Date**: 2024  
**Context**: Chose Turborepo + pnpm for managing component library with multiple demo apps  
**Solution**: Organized as `/packages/ui` (library) + `/apps/web` (Next.js) + `/apps/react` (Vite)  
**Rationale**:

- Turborepo provides efficient caching and parallelization
- pnpm workspace protocol enables symlinked local development
- Separate apps allow testing components in different frameworks
  **References**: `turbo.json`, `pnpm-workspace.yaml`

---

## Build & Bundling Issues

### Rollup Dual Output (CJS + ESM)

**Date**: 2024  
**Context**: Need to support both CommonJS and ESM consumers  
**Solution**: Rollup config outputs both formats, package.json has `main` (CJS) and `module` (ESM) fields  
**Rationale**: Maximum compatibility with different bundlers and environments  
**References**: `packages/ui/rollup.config.mjs`

### Separate Tailwind CSS Build

**Date**: 2024  
**Context**: CSS must be built separately from JS bundles  
**Solution**: Dedicated build step outputs `dist/styles.css` that apps import  
**Rationale**: Allows tree-shaking and prevents style conflicts  
**References**: `packages/ui/package.json` build scripts

---

## Component Patterns

### Compound Component Pattern for Complex Components

**Date**: 2024  
**Context**: Need consistent API for components with sub-components (Kanban, Form, etc.)  
**Solution**: Export namespace object (e.g., `Kanban.Board`, `Kanban.Column`, `Kanban.Card`)  
**Rationale**:

- Better IntelliSense/autocomplete
- Clear hierarchical relationship
- Prevents naming conflicts
  **Examples**: `Kanban`, `Form.Field`  
  **Anti-pattern**: Exporting flat components with prefixes (`KanbanBoard`, `KanbanColumn`)

---

## React Hook Form Issues

### Infinite Re-render in FileInput

**Date**: 2024  
**Context**: FileInput with react-hook-form caused infinite render loops  
**Solution**: Separate `useEffect` hooks for different concerns:

```tsx
// Effect 1: Handle onChange callback
useEffect(() => {
  onChange?.(multiple ? validFiles : validFiles[0] || null);
}, [files, multiple, onChange]);

// Effect 2: Handle clearOnUpload
useEffect(() => {
  if (clearOnUpload && files.length > 0) {
    // cleanup
  }
}, [clearOnUpload, files, cleanupPreviews]);

// Effect 3: Cleanup preview URLs
useEffect(() => {
  return () => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
  };
}, [previewUrls]);
```

**Rationale**: Mixing concerns in one effect caused cascading updates  
**References**: `packages/ui/src/components/Input/FileInput.tsx`

### Form onError Not Firing

**Date**: 2024  
**Context**: Custom Form wrapper wasn't passing `onError` to `handleSubmit`  
**Solution**: Ensure `onError` prop is passed: `handleSubmit(onSubmit, onError)`  
**Rationale**: React Hook Form requires explicit error handler in submit  
**References**: `packages/ui/src/components/Form/`

---

## TypeScript Patterns

### Generic Type Constraints for Form Fields

**Date**: 2024  
**Context**: Need type-safe field names in Form and Field components  
**Solution**: Use `<T extends FieldValues>` and `Path<T>` from react-hook-form  
**Example**:

```tsx
interface FieldProps<T extends FieldValues> {
  name: Path<T>;
  // ...
}
```

**Rationale**: Provides autocomplete for field names and prevents typos  
**References**: `packages/ui/src/components/Form/Field.tsx`

---

## Common Pitfalls & Solutions

### New Components Not Appearing in Build

**Date**: 2024  
**Problem**: Created new component but consumers can't import it  
**Solution**: MUST export from `packages/ui/src/components/index.ts`  
**Rationale**: Index file is the public API surface for the library  
**Prevention**: Run `pnpm sync:shadcn` after adding components

### Tailwind Styles Not Working in Next.js App

**Date**: 2024  
**Problem**: Tailwind classes from `@vdailyapp/ui` not applying in Next.js  
**Solution**: Add to `next.config.js`:

```js
transpilePackages: ["@vdailyapp/ui"];
```

**Rationale**: Next.js doesn't transpile node_modules by default  
**References**: `apps/web/next.config.js`

### Memory Leaks in Components with useEffect

**Date**: 2024  
**Problem**: Preview URLs, timers, or subscriptions not cleaned up  
**Solution**: Always return cleanup function:

```tsx
useEffect(() => {
  // Setup code
  return () => {
    // Cleanup code
  };
}, [deps]);
```

**Common cases**:

- `URL.revokeObjectURL()` for file previews
- `clearTimeout()` / `clearInterval()` for timers
- `.unsubscribe()` for subscriptions

---

## Version Management

### Atomic Version Updates Across Packages

**Date**: 2024  
**Context**: Monorepo has multiple packages that should share version numbers  
**Solution**: `./update_version.sh X.Y.Z` script updates all package.json files  
**Rationale**: Prevents version drift between packages  
**Usage**: `./update_version.sh 1.0.20` before publishing

---

## Testing & CI/CD

### Minimal Test Coverage (Current State)

**Date**: 2024  
**Context**: Test infrastructure set up but few tests written  
**Current**: Vitest + @testing-library/react configured  
**Action Item**: Increase test coverage for critical components  
**Priority**: Form, FileInput, FilterBuilder, Kanban

---

## 3D Components & Three.js Integration

### Scene3D Component with Three.js

**Date**: 2025-10-30  
**Context**: Added 3D visualization support using Three.js and React Three Fiber  
**Solution**: Created Scene3D compound component with Canvas, Box, Sphere, and Light sub-components  
**Dependencies Added**:

- `three@0.180.0` - Core 3D library
- `@react-three/fiber@9.4.0` - React renderer for Three.js
- `@react-three/drei@10.7.6` - Useful helpers for React Three Fiber
- `@types/three@0.180.0` (dev) - TypeScript definitions

**Key Implementation Details**:

- Uses compound component pattern: `Scene3D.Canvas`, `Scene3D.Box`, `Scene3D.Sphere`, `Scene3D.Light`
- Built-in orbit controls for camera navigation
- Interactive objects with hover and click events
- Animation support via `useFrame` hook
- TypeScript type declarations in `three-jsx.d.ts` to extend JSX.IntrinsicElements

**Testing Considerations**:

- Full 3D rendering tests require WebGL context not available in jsdom
- Tests validate module structure and exports only
- Manual browser testing recommended for visual/interactive validation

**Rationale**: Provides modern, declarative API for 3D scenes following React patterns  
**References**:

- `packages/ui/src/components/Scene3D/`
- `packages/ui/src/components/Scene3D/README.md`
- [Three.js Documentation](https://threejs.org/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)

---

## Future Improvements

### Items to Track

- [ ] Add comprehensive tests for all form components
- [ ] Document all Storybook stories
- [ ] Create migration guides for breaking changes
- [ ] Performance benchmarks for drag-and-drop components
- [ ] Accessibility audit for all components
- [ ] Add more 3D primitives (cylinder, cone, torus, etc.)
- [ ] Add Scene3D Storybook examples

---

## Component-Specific Notes

### Flow Component (@xyflow/react)

**Date**: 2025-10-30  
**Context**: Added Flow component using @xyflow/react library for interactive diagrams  
**Solution**: Created compound component (Flow.Canvas, Flow.Node, Flow.Edge) following Kanban pattern  
**Type Workarounds**:

- Background `variant` prop requires `as any` cast due to type mismatch between our types and ReactFlow's
- `nodeTypes` and `edgeTypes` require `as any` cast for component type compatibility
- `getStraightPath` doesn't accept `sourcePosition` and `targetPosition` parameters in newer versions

**Rationale**: @xyflow/react was already in dependencies, providing a robust foundation for flow diagrams  
**References**:

- `packages/ui/src/components/Flow/`
- `apps/web/stories/Flow.stories.tsx`

---

## Quick Reference

### Critical Files

- `packages/ui/src/components/index.ts` - Component exports (public API)
- `packages/ui/rollup.config.mjs` - Build configuration
- `turbo.json` - Task pipeline and caching
- `pnpm-workspace.yaml` - Workspace definition

### Critical Commands

```bash
pnpm build:ui           # Build library only
pnpm check-types        # TypeScript validation
./update_version.sh     # Sync versions
pnpm sync:shadcn        # Update component exports
```

---

## AI Kit Components

### AI Conversational Kit Enhancement

**Date**: 2026-03-02
**Context**: Added specialized AI features to the existing Chat component library.
**Solution**:

- Enhanced `Chat.Input` with slash command support using `cmdk`.
- Added `isStreaming` state to `Chat.Message` with a pulsing cursor animation.
- Improved `Chat.Typing` with a dedicated "AI thinking" state (`isAI` prop).
- Upgraded `MarkdownPreview` with "Copy" and "Apply code" functionality for code blocks.
- Created `AIKit.stories.tsx` to demonstrate AI-specific UX patterns.

**Rationale**: Provides a professional, developer-friendly interface for AI-powered features within the existing UI library.

**References**:

- `packages/ui/src/components/Chat/`
- `packages/ui/src/components/MarkdownPreview/MarkdownPreview.tsx`
- `apps/web/stories/AIKit.stories.tsx`

---

## Component Implementation

### Multi-View Calendar Component

**Date**: 2026-03-02
**Context**: Implemented a comprehensive Calendar component with multiple views (Month, Week, Day, Agenda).
**Solution**:

- Created `Calendar` compound component managing state (view, current date).
- Implemented `CalendarHeader` for navigation and view switching.
- Implemented `MonthView`, `WeekView`, `DayView`, and `AgendaView` sub-components.
- Used `date-fns` for robust date logic and Tailwind CSS for styling.
- Followed the project's established pattern for components (types, implementation, sub-components, index).

**Rationale**: Provides a versatile calendar interface for scheduling and event management, designed to integrate with future drag-and-drop and Kanban features.

**References**:

- `packages/ui/src/components/Calendar/`
- `.opencode/plans/calendar-implementation.md`

### Calendar DndContext Flexibility

**Date**: 2026-03-02
**Context**: Support cross-component dragging between Calendar and other components (like Kanban).
**Solution**:

- Added `useInternalDndContext` prop to `CalendarProps` (defaulting to `true`).
- Conditionally wrap `Calendar` content with `DndContext` based on `useInternalDndContext`.
- Introduced `CalendarDndMonitor` using `useDndMonitor` to handle drag events when an external `DndContext` is provided.
- Ensured `DragOverlay` and `activeEvent` state still function by hooking into the appropriate context (internal or external).

**Rationale**: Allows developers to unify drag-and-drop state across different components by wrapping them in a single top-level `DndContext`.
**References**: `packages/ui/src/components/Calendar/Calendar.tsx`, `packages/ui/src/components/Calendar/Calendar.types.ts`

---

_Last Updated: 2026-03-02_
