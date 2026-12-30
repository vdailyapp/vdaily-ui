# VDaily UI

React UI packages used by the VDaily apps.

**[Browse the components in Storybook](https://vdailyapp.github.io/vdaily-ui/)**

| Package | What it is |
| --- | --- |
| [`@vdailyapp/ui`](packages/ui) | Full component library on Tailwind CSS, Radix UI and Ant Design: forms, tables, calendar, kanban, chat, charts, flow and more |
| [`@vdailyapp/core`](packages/core) | Small, dependency-free components and design tokens with inline styles |
| [`@vdailyapp/icons`](packages/icons) | 111 SVG icons for React and React Native |
| [`@vdailyapp/utils`](packages/utils) | Small utility functions |

All packages share one version.

## Quick start

The packages are on GitHub Packages, which needs a token even to install. Create a
[personal access token](https://github.com/settings/tokens) with the `read:packages` scope and add this to `.npmrc`:

```ini
@vdailyapp:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```bash
pnpm add @vdailyapp/ui
```

```tsx
import { Button } from '@vdailyapp/ui';
import '@vdailyapp/ui/styles.css';

export const Save = () => <Button variant="primary">Save</Button>;
```

`@vdailyapp/ui` needs React 18. `@vdailyapp/core` and `@vdailyapp/icons` work with React 18 and later.

## Development

You need Node.js 18 or later, [pnpm](https://pnpm.io) 8 and [Bun](https://bun.sh) (it builds `core` and `icons`).

```bash
pnpm install
pnpm build:packages   # build every package
pnpm storybook        # browse the components at http://localhost:6006
pnpm turbo lint type-check test --filter='./packages/*'
```

```
packages/   published packages, plus shared config (config-*)
apps/web    Storybook and a Next.js playground
apps/react  Vite playground
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to propose a change.

## License

[MIT](LICENSE)
