# VDaily UI Component Library - AI Coding Instructions

## Architecture Overview

This is a React TypeScript component library (`vdaily-ui`) with a monorepo structure under `/packages/ui/src/components/`. Components follow a compound pattern with sub-components attached to main exports (e.g., `Form.Item`, `Form.Submit`).

## Key Patterns & Conventions

### Component Structure

- Use compound components: Attach related sub-components as static properties (`Form.Item = Field`)
- Export both named exports and attach to main component: `export { Form }; Form.useForm = useForm`
- Place components in folders with `index.tsx` as main export
- Use TypeScript interfaces extending base props when needed

### Form Architecture

- Built on `react-hook-form` with `zod` validation via `@hookform/resolvers/zod`
- Forms use `FormProvider` context for nested field access
- FileInput integrates with dropzone and includes preview functionality with cleanup
- Handle side effects (like `clearOnUpload`) in separate `useEffect` hooks to prevent infinite loops

### File Input Patterns

```tsx
// Separate onChange and cleanup effects to prevent infinite updates
useEffect(() => {
  onChange?.(multiple ? validFiles : validFiles[0] || null);
}, [files, multiple, onChange]);

useEffect(() => {
  if (clearOnUpload && files.length > 0) {
    // cleanup logic
  }
}, [clearOnUpload, files, cleanupPreviews]);
```

### Component Props Patterns

- Extend base interfaces: `extends Omit<InputProps<File>, 'value'>`
- Use generic types for form components: `<T extends FieldValues>`
- Include comprehensive prop documentation with JSDoc comments
- Provide sensible defaults and optional configuration

### Styling & UI

- Uses Tailwind CSS classes with conditional styling based on state
- Responsive design with flex layouts
- Consistent spacing with `space-y-*` and `gap-*` utilities
- State-based styling (hover, active, error states)

## Integration Points

### External Dependencies

- `react-dropzone-esm` for file handling
- `react-hook-form` for form state management
- `uuid` for unique identifiers
- Custom `Icon`, `Preview`, `Button` components from sibling directories

### Cross-Component Communication

- Use React Context (`FormProvider`) for form field communication
- Event-driven updates via callbacks (`onChange`, `onSubmit`, `onError`)
- Ref forwarding with `useImperativeHandle` for external control

## Development Workflow

### File Organization

```
/packages/ui/src/components/
├── Form/
│   ├── Form.tsx          # Main form component
│   ├── Field.tsx         # Form field wrapper
│   └── Form.types.ts     # Type definitions
├── Input/
│   └── FileInput/
│       └── index.tsx     # File upload component
└── [ComponentName]/
    └── index.tsx         # Standard structure
```

### Error Prevention

- Always cleanup file URLs in FileInput components using `URL.revokeObjectURL()`
- Separate effects for different concerns to prevent dependency loops
- Use proper dependency arrays in `useEffect` hooks
- Handle async operations and cleanup in `useEffect` return functions

### Testing & Debugging

- Components should handle edge cases (empty files, validation errors)
- Provide meaningful error messages with customization options
- Include accessibility attributes (`aria-label`, proper semantic HTML)

## Quick Reference

- Form validation: Use `zodResolver(validationSchema)`
- File handling: Always cleanup preview URLs on unmount/remove
- Component exports: Use compound pattern for related functionality
- State management: Prefer controlled components with callback props
- Styling: Tailwind utility classes with conditional logic
