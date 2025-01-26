import { IconBaseProps } from 'react-icons';
import * as fa5Icons from 'react-icons/fa';
import * as fa6Icons from 'react-icons/fa6';
import * as fcIcons from 'react-icons/fc';
import * as ioIcons from 'react-icons/io';
import * as luIcons from 'react-icons/lu';

// import * as svgIcons from '@/assets/svgs';
const svgIcons = {};

import { cn } from '../utils';

const iconSets = {
  default: svgIcons,
  lu: luIcons,
  fa6: fa6Icons,
  fc: fcIcons,
  fa5: fa5Icons,
  io: ioIcons,
  svg: svgIcons,
} as const;

export const allIconName: any = Object.keys(iconSets)
  .map((set) => {
    return Object.keys(iconSets[set]).map((icon) => `${icon}:${set}`);
  })
  .flat();

export type iconSetsProps = {
  default: IconBaseProps;
  lu: IconBaseProps;
  fa6: IconBaseProps;
  fc: IconBaseProps;
  fa5: IconBaseProps;
  svg: IconBaseProps;
};

export type IconSetName<T extends keyof typeof iconSets> = keyof (typeof iconSets)[T];
export type IconName =
  | `${IconSetName<'lu'>}:lu`
  | `${IconSetName<'fa6'>}:fa6`
  | `${IconSetName<'fc'>}:fc`
  | `${IconSetName<'fa5'>}:fa5`
  | `${IconSetName<'svg'>}:svg`
  | `${IconSetName<'io'>}:io`
  | IconSetName<'default'>;

export type IconProps<T extends keyof typeof iconSets> = {
  name: IconName;
  type?: T;
  fontSize?: number; // Allow custom font size
  width?: number; // Allow custom width
  height?: number; // Allow custom height
  className?: string;
} & (T extends keyof iconSetsProps ? iconSetsProps[T] : never);

export function Icon<T extends keyof typeof iconSets = 'default'>({
  name,
  type,
  fontSize = 24, // Default font size
  width,
  height,
  className,
  ...props
}: IconProps<T>) {
  const [iconName, iconType] = name?.split(':') as [string, T | undefined];
  const IconComponent = (iconSets[iconType || 'default'] as any)?.[iconName];

  const finalWidth = width || fontSize;
  const finalHeight = height || fontSize;

  if (IconComponent) {
    return (
      <div className={cn('text-[24px]', className)}>
        <IconComponent width={finalWidth} height={finalHeight} {...props} />
      </div>
    );
  }

  return (
    <img
      alt="icon"
      src={IconComponent}
      width={finalWidth || 24}
      height={finalHeight || 24}
      className={cn('object-cover', className)}
    />
  );
}
