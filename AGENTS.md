# Agent Instructions for VDaily UI

This document provides essential information for AI agents working on the VDaily UI project.

## Project Architecture

- **Monorepo**: Turborepo + pnpm 8.15.6.
- **Packages**:
  - `packages/ui`: Main React TypeScript component library (@vdailyapp/ui).
  - `packages/core`: Dependency-free components and design tokens (@vdailyapp/core), built with Bun.
  - `packages/icons`: SVG icons for React and React Native (@vdailyapp/icons), built with Bun.
  - `packages/utils`: Shared utility functions (@vdailyapp/utils).
  - `packages/config-*`: Shared configurations (ESLint, Prettier, Tailwind, TypeScript).
- **Apps**:
  - `apps/web`: Next.js application (includes Storybook).
  - `apps/react`: Vite application.

## Build, Lint, and Test Commands

### Root Commands (Turbo)

- `pnpm build`: Build all packages and apps.
- `pnpm build:packages`: Build every package, without the apps.
- `pnpm dev`: Start all development servers.
- `pnpm lint`: Run linting across the monorepo.
- `pnpm type-check`: Run TypeScript checks across the monorepo.
- `pnpm format`: Run Prettier on all files.

### Package-Specific (@vdailyapp/ui)

- `pnpm build`: Run production build.
- `pnpm dev`: Run Rollup in watch mode.
- `pnpm test`: Run all tests using Vitest.
- `pnpm test -t 'pattern'`: Run specific tests by name.
- `pnpm test path/to/file.test.tsx`: Run a single test file.
- `pnpm type-check`: Run TypeScript check.
- `pnpm size`: After a build, print the initial and lazy bundle size of every component.
- `pnpm sync:shadcn`: Sync component exports.

## Code Style & Conventions

### 1. Component Patterns

- **Compound Components**: Preferred for complex components (e.g., `Form.Item`, `Kanban.Board`).
- **File Structure**:
  ```
  ComponentName/
  ├── ComponentName.tsx       # Main implementation
  ├── ComponentName.types.ts  # Types and interfaces
  ├── index.ts/tsx            # Public API (export * from './ComponentName')
  ├── README.md               # Local documentation
  └── ComponentName.test.tsx  # Unit tests (Vitest)
  ```
- **Exports**: Always export new components in `packages/ui/src/components/index.ts`.

### 2. TypeScript Guidelines

- **Strict Mode**: Use strict TypeScript; avoid `any` (use `unknown` or specific types).
- **Generics**: Use descriptive names (e.g., `<TData extends object>` instead of `<T>`).
- **Prop Types**: Extend base HTML props using `React.HTMLAttributes` or `React.InputHTMLAttributes` when appropriate.
- **Interfaces**: Define interfaces for props in `ComponentName.types.ts`.

### 3. Styling (Tailwind CSS)

- **Utility**: Use the `cn()` utility from `@/components/utils` for class merging.
- **Pattern**: `cn('base-classes', className, { 'conditional-class': condition })`.
- **Responsive**: Mobile-first approach with `sm:`, `md:`, `lg:` breakpoints.

### 4. Imports

- Group imports: React/framework, external libraries, local workspace packages, relative files.
- Use `workspace:*` for inter-package dependencies in `package.json`.

### 5. Forms (React Hook Form + Zod)

- **Validation**: Always use `zod` schemas with `zodResolver`.
- **Generic Forms**: Implement forms using `<T extends FieldValues>` for type safety.
- **Sub-components**: Use `Form.Item` (wraps `Field`) and `Form.Submit`.

### 6. Error Handling

- **Forms**: Use `onError` callback in `Form` component to handle validation failures.
- **Logic**: Use `try/catch` with specific error logging. Avoid swallowing errors.
- **Cleanup**: Always return a cleanup function in `useEffect` for timers, subscriptions, or object URLs.

### 7. Bundle Size

- Inside the library, render icons with `BaseIcon` and an icon imported from `lucide-react`. Do not use `Icon` or `react-icons/<set>`: both pull in whole icon sets.
- Load heavy editors and rarely opened UI with `React.lazy`, as in `Input/Codemirror`.
- Do not re-export third-party names directly (`export { x } from 'pkg'`). They stay in every bundle when the package lacks `sideEffects: false`.

## Memory & Decisions

- **Project Memory**: Refer to `.github/memory/memory.md` for project history and architectural decisions.
- **Updates**: When resolving significant bugs or making architectural changes, update `memory.md` following the pattern:

  ```markdown
  ## [Category]

  ### [Title]

  **Date**: YYYY-MM-DD
  **Context**: ...
  **Solution**: ...
  ```

## Testing Strategy

- **Runner**: Vitest.
- **Library**: `@testing-library/react` and `@testing-library/jest-dom`.
- **Convention**: Place `.test.tsx` files alongside the component. Focus on testing behavior and accessibility.

## Storybook

- **Location**: `apps/web/stories/`.
- **Run**: `pnpm storybook` from the root or `apps/web`.
- **Pattern**: One story file per component using CSF 3.0 format.

## Versioning

- All packages share one version. Run the **Release** workflow in GitHub Actions; do not edit versions by hand.

## Common Pitfalls & Solutions

1. **Infinite Re-renders**: Often caused by unstable object references in `useEffect` or `useMemo`. Separate `useEffect` hooks by concern.
2. **Missing Exports**: New components MUST be exported in `packages/ui/src/components/index.ts` to be available in the library.
3. **Tailwind Processing**: Ensure `apps` have the correct Tailwind configuration to process classes from `packages/ui`.
4. **Type Safety**: Always run `pnpm type-check` before committing to catch generic or missing types.
5. **Asset Cleanup**: Always use `URL.revokeObjectURL` for any temporary URLs created for file previews.
6. **Form State**: Access form state via `useFormContext()` within sub-components of a `Form`.
