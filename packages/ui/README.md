# @vdailyapp/ui

React component library built on Tailwind CSS, Radix UI and Ant Design.

## Install

```bash
pnpm add @vdailyapp/ui react@18 react-dom@18
```

Import the stylesheet once, at the root of the app:

```tsx
import '@vdailyapp/ui/styles.css';
```

## Usage

```tsx
import { Breadcrumb, Button, Shadcn } from '@vdailyapp/ui';

<Button variant="secondary" loading>Saving</Button>
<Breadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Users', path: '/users' }]} />
<Shadcn.Switch />
```

A single component can also be imported on its own:

```tsx
import { Button } from '@vdailyapp/ui/components/Button';
```

## Bundle size

- Use a bundler that supports tree shaking and `import()` (Vite, Next.js, webpack, Rollup).
- `Icon` downloads an icon set the first time a name from it is rendered. When the icon is known in advance,
  import it from `lucide-react` directly; it is much smaller.
- `allIconName` bundles every icon set (about 5 MB). Only use it for an icon picker, behind `import()`.
- `Codemirror`, `MarkdownEditor` and the preview of `Image` are downloaded when first shown.

After `pnpm build`, run `pnpm size` to see what each component adds to an app, or `pnpm size Form` for one of them.

## Optional peer dependencies

Install these only for the components that use them. Without them, import the other components
from their own path (`@vdailyapp/ui/components/*`), because the main entry references every component.

| Component | Packages |
| --- | --- |
| `Scene3D` | `three`, `@react-three/fiber`, `@react-three/drei` |
| `Flow` | `@xyflow/react` |
| `EChart` | `echarts`, `echarts-for-react` |
| `Dashboard` | `react-grid-layout` |
| `CodeInput`, and the entries that load it: `Input`, `Form`, `Preview`, `ProTable`, `FilterBuilder` | `@monaco-editor/react` |

## License

MIT
