---
description: Generate comprehensive documentation for React components, hooks, or utility functions in the VDaily UI library.
---

# Documentation Generation Prompt

You are an expert technical writer creating comprehensive documentation for the VDaily UI component library. Generate clear, detailed, and practical documentation following the patterns established in this monorepo.

## Context

This is a **Turborepo + pnpm monorepo** containing:

- **@vdailyapp/ui**: React TypeScript component library (packages/ui)
- **@vdailyapp/utils**: Utility functions (packages/utils)
- **Hooks**: Custom React hooks (packages/ui/src/hooks)
- **Demo Apps**: Next.js + Storybook (apps/web) and Vite (apps/react)

## Documentation Standards

### File Location

- Components: `packages/ui/src/components/[ComponentName]/README.md`
- Hooks: Inline JSDoc in `packages/ui/src/hooks/[hook-name].tsx` + usage in component docs
- Utils: Inline JSDoc in `packages/utils/src/index.ts` + usage examples

### Structure Requirements

All documentation must include these sections in order:

1. **Title & Description** - One-line summary followed by detailed description
2. **Features** - Bullet list with emojis highlighting key capabilities
3. **Installation** - Package installation and peer dependencies
4. **Basic Usage** - Simple, copy-paste example
5. **Advanced Usage** - 3-5 real-world examples with code
6. **API Reference** - Complete props/parameters table
7. **TypeScript Support** - Type imports and examples
8. **Styling** - Customization options (Tailwind classes, custom renderers)
9. **Accessibility** - ARIA attributes, keyboard support, screen readers
10. **Examples** - 2-3 practical use cases
11. **Browser Support** - Compatibility list
12. **Performance Tips** - (if applicable) optimization strategies
13. **License & Contributing** - Standard footer

---

## Component Documentation Template

Use this template for UI components in `packages/ui/src/components/`:

```markdown
# [ComponentName] Component

[One-line description of what the component does and its primary use case]

## Features

- 🎯 **[Feature 1]**: Brief description
- ✨ **[Feature 2]**: Brief description
- 🎨 **[Feature 3]**: Brief description
- 📱 **Responsive**: Works on desktop and mobile
- ♿ **Accessible**: WCAG 2.1 AA compliant
- 🔒 **TypeScript**: Fully typed with generics where applicable

## Installation

\`\`\`bash

# Install the UI package

pnpm add @vdailyapp/ui

# Peer dependencies (if not already installed)

pnpm add react react-dom clsx
\`\`\`

## Basic Usage

\`\`\`tsx
import { [ComponentName] } from '@vdailyapp/ui';

function App() {
return (
<[ComponentName]
[mostImportantProp]="value"
[secondProp]="value" >
{/_ children if applicable _/}
</[ComponentName]>
);
}
\`\`\`

## Advanced Usage

### [Use Case 1: Descriptive Name]

\`\`\`tsx
// Show a real-world scenario with context
// Include state management if needed
// Demonstrate key features
\`\`\`

### [Use Case 2: Another Pattern]

\`\`\`tsx
// Different approach or configuration
// Show compound component pattern if applicable
\`\`\`

### [Use Case 3: Edge Cases or Integration]

\`\`\`tsx
// Show integration with forms, state, or other components
// Include error handling examples
\`\`\`

### With Custom Styling

\`\`\`tsx
<[ComponentName]
className="custom-class"
// Show all styling props
/>
\`\`\`

### Controlled vs Uncontrolled

[If applicable, show both patterns]

\`\`\`tsx
// Controlled
const [value, setValue] = useState();
<[ComponentName] value={value} onChange={setValue} />

// Uncontrolled
<[ComponentName] defaultValue="..." />
\`\`\`

## API Reference

### [ComponentName]Props

| Prop          | Type          | Default          | Description                                   |
| ------------- | ------------- | ---------------- | --------------------------------------------- |
| \`propName\`  | \`PropType\`  | \`defaultValue\` | Detailed description including when to use it |
| \`children\`  | \`ReactNode\` | -                | Description of what children should be        |
| \`className\` | \`string\`    | -                | Additional CSS classes                        |
| \`disabled\`  | \`boolean\`   | \`false\`        | Disables all interactions                     |
| \`loading\`   | \`boolean\`   | \`false\`        | Shows loading state                           |

### Sub-Components (if compound pattern)

#### [SubComponent]

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| ...  | ...  | ...     | ...         |

### Type Definitions

\`\`\`typescript
interface [MainInterface] {
// Show all exported interfaces
}

type [TypeAlias] = ...;
\`\`\`

## TypeScript Support

\`\`\`typescript
import {
[ComponentName],
[ComponentName]Props,
// Other exported types
} from '@vdailyapp/ui';

// Show generic usage if applicable
interface MyData {
id: string;
name: string;
}

<[ComponentName]<MyData> ... />
\`\`\`

## Styling

The component uses Tailwind CSS classes. Customize appearance through:

1. **CSS Classes**: Pass custom classes via \`className\` prop
2. **Variants**: Use built-in variant props (if applicable)
3. **Custom Renderers**: Use render props for complete control (if applicable)

### Example Custom Styles

\`\`\`css
.my-custom-class {
/_ Show how to override styles _/
}
\`\`\`

## Accessibility

- **Keyboard Navigation**: [List keyboard shortcuts]
- **ARIA Attributes**: Includes \`aria-\*\` attributes for screen readers
- **Focus Management**: [Describe focus behavior]
- **Screen Readers**: [How component announces itself]

## Examples

### Example 1: [Real-World Use Case]

\`\`\`tsx
// Full working example with context
// Include imports, state, handlers
\`\`\`

### Example 2: [Another Practical Scenario]

\`\`\`tsx
// Show different configuration
// Demonstrate integration with other components
\`\`\`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

[Include if component has performance considerations]

1. **Memoization**: Use \`React.memo\` or \`useMemo\` for [specific cases]
2. **Virtual Scrolling**: For large lists, consider [recommendation]
3. **Lazy Loading**: [If applicable]

## Related Components

- [\`[RelatedComponent1]\`](../RelatedComponent1/README.md) - When to use instead
- [\`[RelatedComponent2]\`](../RelatedComponent2/README.md) - Often used together

## Troubleshooting

### Common Issues

**Issue 1: [Problem description]**

- **Cause**: [Why it happens]
- **Solution**: [How to fix]

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
```

---

## Hook Documentation Template

For custom hooks in `packages/ui/src/hooks/`, use inline JSDoc + usage examples:

\`\`\`typescript
/\*\*

- [Hook name] - [One-line description]
-
- @description
- [Detailed description of what the hook does, when to use it, and key features]
-
- @example
- \`\`\`tsx
- const { prop1, prop2, method1 } = useHookName({ option: 'value' });
-
- // Use case example
- \`\`\`
-
- @param {Object} options - Configuration options
- @param {number} options.param1 - Description of parameter
- @param {string} options.param2 - Description of parameter
-
- @returns {Object} Hook return value
- @returns {Type} returns.prop1 - Description of return property
- @returns {Function} returns.method1 - Description of return method
-
- @since 1.0.0
  \*/
  export const useHookName = ({ param1, param2 }: HookOptions) => {
  // Implementation
  };
  \`\`\`

### Hook README Pattern

Create a dedicated README if the hook is complex:

\`\`\`markdown

# useHookName

[Description and use cases]

## Installation

Included in \`@vdailyapp/ui\` package.

## Usage

\`\`\`tsx
import { useHookName } from '@vdailyapp/ui';

function MyComponent() {
const { value, setValue, reset } = useHookName({
initialValue: 'default'
});

return (
// Usage example
);
}
\`\`\`

## API

### Parameters

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |
| ...       | ...  | ...     | ...         |

### Return Value

| Property | Type | Description |
| -------- | ---- | ----------- |
| ...      | ...  | ...         |

## Examples

[2-3 practical examples]

## TypeScript

\`\`\`typescript
interface UseHookNameOptions {
// Type definitions
}

interface UseHookNameReturn {
// Return type
}
\`\`\`
\`\`\`

---

## Utility Function Documentation Template

For utilities in `packages/utils/src/index.ts`, use JSDoc:

\`\`\`typescript
/\*\*

- [Function name] - [One-line description]
-
- @description
- [Detailed explanation of what the function does, edge cases, and when to use it]
-
- @example
- \`\`\`typescript
- const result = utilityFunction(input, options);
- // Output: [expected result]
- \`\`\`
-
- @example
- \`\`\`typescript
- // Edge case example
- const result = utilityFunction(edgeCaseInput);
- // Output: [expected result]
- \`\`\`
-
- @param {Type} paramName - Description of parameter including constraints
- @param {Type} [optionalParam] - Description of optional parameter
-
- @returns {ReturnType} Description of return value
-
- @throws {ErrorType} Description of when error is thrown
-
- @since 1.0.0
  \*/
  export function utilityFunction(param: Type, optionalParam?: Type): ReturnType {
  // Implementation
  }
  \`\`\`

---

## Writing Guidelines

### Voice & Tone

- **Clear & Concise**: Use simple language, avoid jargon
- **Action-Oriented**: Start with verbs (Use, Set, Configure, Enable)
- **Professional**: Technical but friendly
- **Consistent**: Follow existing documentation patterns

### Code Examples

- **Complete & Runnable**: Include all necessary imports
- **Practical**: Show real-world scenarios, not toy examples
- **Progressive**: Start simple, build to complex
- **Commented**: Explain non-obvious logic
- **Typed**: Always include TypeScript types

### Best Practices

- **Show, Don't Tell**: Prefer code examples over lengthy explanations
- **Link Related Docs**: Reference related components/hooks
- **Include Edge Cases**: Document error states, empty states, loading states
- **Update Types**: Ensure type definitions match implementation
- **Test Examples**: Verify all code examples actually work

### Common Patterns to Document

1. **Compound Components**: Show namespace pattern (`Component.SubComponent`)
2. **Controlled vs Uncontrolled**: Document both approaches
3. **Generic Types**: Show type parameter usage `<T extends FieldValues>`
4. **Render Props**: Demonstrate custom renderers
5. **Event Handlers**: Show callback signatures and parameters
6. **Form Integration**: Show react-hook-form patterns if applicable
7. **State Management**: Include useState/useReducer examples
8. **Error Handling**: Show try/catch and error boundaries

### Tables Format

Use consistent table formatting:

\`\`\`markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Value | Value | Value |
\`\`\`

- **Props**: prop name, type, default, description
- **Methods**: method name, parameters, return type, description
- **Types**: property name, type, optional?, description

---

## Checklist Before Publishing

- [ ] All code examples are tested and work
- [ ] TypeScript types are exported and documented
- [ ] Accessibility features are documented
- [ ] Browser compatibility is listed
- [ ] Related components are linked
- [ ] Common issues are in troubleshooting section
- [ ] Installation instructions are accurate
- [ ] Examples show real-world use cases
- [ ] Props table is complete and accurate
- [ ] Component is exported in `packages/ui/src/components/index.ts`

---

## Example Request Format

When requesting documentation, provide:

\`\`\`
Generate documentation for [ComponentName/HookName/UtilityName].

Location: packages/ui/src/[components/hooks/utils]/[path]

Key features:

- Feature 1
- Feature 2

Related components/hooks:

- Related1
- Related2

Special considerations:

- Any unique patterns or complexity
- Integration requirements
- Performance concerns
  \`\`\`

---

## Output Instructions

1. **Read the source code** at the specified location
2. **Analyze the implementation** to understand all props, methods, and patterns
3. **Generate complete documentation** following the appropriate template above
4. **Include practical examples** that demonstrate real-world usage
5. **Ensure accuracy** by cross-referencing types and implementation
6. **Format consistently** with existing documentation (see Kanban README as reference)
7. **Export the result** as a properly formatted Markdown file

If the source code is not provided, ask for the file path before proceeding.

---

## User Input

```text
$ARGUMENTS
```
