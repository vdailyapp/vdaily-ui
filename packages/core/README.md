# @vdailyapp/core

Dependency-free React components and design tokens. Styles are inline, so there is no stylesheet to import.

```bash
pnpm add @vdailyapp/core
```

```tsx
import { Alert, Button, Input, theme } from '@vdailyapp/core';

<Input label="Email" error="Required" />
<Button variant="primary" loading>Save</Button>
<Alert tone="warning">Unsaved changes</Alert>
<div style={{ color: theme.colors.accent.teal }} />
```

- **Tokens:** `theme` (colors, radii, typography, shadows, z-index) and the `Tone` type. Also available from `@vdailyapp/core/theme`.
- **Controls:** `Button`, `IconButton`, `Input`, `Textarea`, `Select`, `Checkbox`, `Switch`, `SegmentedControl`, `Tabs`.
- **Display:** `Avatar`, `Badge`, `Card`, `Divider`, `Kbd`, `ProgressBar`, `Skeleton`, `Spinner`, `Tooltip`, `SidebarItem`.
- **Feedback:** `Alert`, `Modal`, `ConfirmDialog`, `StateView`.

Components set the matching ARIA roles and support keyboard navigation. `Avatar` draws people as circles and agents as rounded squares (`kind="person"` or `kind="agent"`).

## Development

`pnpm build`, `pnpm type-check` and `pnpm test` need [Bun](https://bun.sh).

## License

MIT
