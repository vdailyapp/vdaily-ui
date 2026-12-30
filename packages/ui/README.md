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
