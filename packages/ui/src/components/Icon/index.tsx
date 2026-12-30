import { ComponentType, lazy, ReactElement, Suspense } from 'react';
import { IconBaseProps } from 'react-icons';

import { BaseIcon } from './BaseIcon';

export { allIconName } from './iconNames';

const DEFAULT_ICON_SET = 'default';

// Icon sets are large, so each one is only downloaded when an icon of that set is rendered
type IconSets = {
  default: typeof import('lucide-react');
  lu: typeof import('react-icons/lu');
  fa6: typeof import('react-icons/fa6');
  fc: typeof import('react-icons/fc');
  fa5: typeof import('react-icons/fa');
  io: typeof import('react-icons/io');
  svg: object;
};

type IconSetKey = keyof IconSets;

export type IconSetName<T extends IconSetKey> = keyof IconSets[T];
export type IconName =
  | `${IconSetName<'lu'>}:lu`
  | `${IconSetName<'fa6'>}:fa6`
  | `${IconSetName<'fc'>}:fc`
  | `${IconSetName<'fa5'>}:fa5`
  | `${IconSetName<'svg'>}:svg`
  | `${IconSetName<'io'>}:io`
  | IconSetName<'default'>;

// Type definitions
type NamedIconProps = {
  name: IconName;
  type?: IconSetKey;
  fontSize?: number;
  width?: number;
  height?: number;
  className?: string;
  fallback?: ReactElement;
};

export type IconProps = NamedIconProps & IconBaseProps;

type IconSetProps = IconBaseProps &
  Pick<IconProps, 'fontSize' | 'width' | 'height'> & { iconName: string; fallback: ReactElement };

const lazyIconSet = (load: () => Promise<any>) =>
  lazy(() =>
    load()
      .catch(() => ({})) // offline or outdated chunk: show the fallback instead of crashing the page
      .then((icons) => ({
        default: ({ iconName, fallback, ...props }: IconSetProps) => {
          const IconComponent: ComponentType<IconBaseProps> | undefined = icons[iconName];
          if (!IconComponent) {
            console.error(`Icon not found: ${iconName}`);
            return fallback;
          }
          return <BaseIcon as={IconComponent} {...props} />;
        },
      })),
  );

const iconSets: Partial<Record<string, ReturnType<typeof lazyIconSet>>> = {
  default: lazyIconSet(() => import('lucide-react')),
  lu: lazyIconSet(() => import('react-icons/lu')),
  fa6: lazyIconSet(() => import('react-icons/fa6')),
  fc: lazyIconSet(() => import('react-icons/fc')),
  fa5: lazyIconSet(() => import('react-icons/fa')),
  io: lazyIconSet(() => import('react-icons/io')),
};

export function Icon({ name, type = DEFAULT_ICON_SET, fallback = <></>, ...props }: IconProps): ReactElement {
  const [iconName, iconType = type] = (name ?? '').split(':');
  const IconSet = iconSets[iconType];

  if (!iconName || !IconSet) {
    console.error(iconName ? `Icon not found: ${name}` : `Invalid icon name provided: ${name}`);
    return fallback;
  }

  const { fontSize, width, height, className } = props;

  return (
    // An empty icon of the same size holds the place while the set loads
    <Suspense fallback={<BaseIcon {...{ fontSize, width, height, className }} aria-hidden />}>
      <IconSet iconName={iconName} fallback={fallback} {...props} />
    </Suspense>
  );
}
