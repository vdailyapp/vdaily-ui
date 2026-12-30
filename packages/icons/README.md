# @vdailyapp/icons

111 SVG icons for React and React Native, on a 24×24 grid with a 1.5 px stroke.

```bash
pnpm add @vdailyapp/icons
# React Native also needs react-native-svg
```

```tsx
import { MembersIcon, StateDraftIcon } from '@vdailyapp/icons';

<MembersIcon size={20} />
<StateDraftIcon size={16} title="Draft" />
```

On React Native, import from `@vdailyapp/icons/native`.

| Prop | Type | Default |
| --- | --- | --- |
| `size` | `number \| string` | `24` |
| `color` | `string` | `currentColor` |
| `strokeWidth` | `number` | `1.5` |
| `absoluteStrokeWidth` | `boolean` | `false` |
| `title` | `string` | none; sets the accessible label |

Other props go to the `<svg>` element. The package also ships `@vdailyapp/icons/sprite.svg`, `@vdailyapp/icons/svg/*` and `@vdailyapp/icons/meta.json`.

## Add an icon

1. Add `svg/<name>.svg`: 24×24 view box, `currentColor`, stroke 1.5, 2 px margin.
2. Describe it in `meta.json`.
3. Run `pnpm build` (needs [Bun](https://bun.sh)). It checks the SVG and generates the components.

## License

MIT
