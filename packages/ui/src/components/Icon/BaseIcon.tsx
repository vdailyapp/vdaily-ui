import { ComponentType, PropsWithChildren } from 'react';
import { IconBaseProps } from 'react-icons';

import { cn } from '../utils';

const DEFAULT_FONT_SIZE = 24;

export type BaseIconProps = PropsWithChildren<IconBaseProps> & {
  as?: ComponentType<IconBaseProps>;
  fontSize?: number;
  width?: number;
  height?: number;
};

/**
 * Renders an icon component that is already imported.
 * Library components use this instead of `Icon`, which has to load a whole icon set to find a name.
 */
export const BaseIcon = ({
  as: Component = 'svg' as unknown as ComponentType<IconBaseProps>,
  fontSize = DEFAULT_FONT_SIZE,
  width,
  height,
  className,
  ...props
}: BaseIconProps) => (
  <div className={cn('inline-flex items-center justify-center', className)}>
    <Component width={width || fontSize} height={height || fontSize} {...props} />
  </div>
);
