import { createElement, forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import * as RNSvg from 'react-native-svg';
import type { IconNode, NativeIconProps } from '../types.js';

const tagMapping: Record<string, any> = {
  svg: RNSvg.Svg,
  path: RNSvg.Path,
  circle: RNSvg.Circle,
  rect: RNSvg.Rect,
  line: RNSvg.Line,
  polyline: RNSvg.Polyline,
  polygon: RNSvg.Polygon,
  ellipse: RNSvg.Ellipse,
};

export function createNativeIcon(
  name: string,
  iconNode: IconNode
): ForwardRefExoticComponent<NativeIconProps & RefAttributes<any>> {
  const Component = forwardRef<any, NativeIconProps>(
    (
      {
        size = 24,
        color = 'currentColor',
        strokeWidth = 1.5,
        absoluteStrokeWidth = false,
        title,
        children,
        ...rest
      },
      ref
    ) => {
      const calculatedStrokeWidth = absoluteStrokeWidth
        ? (Number(strokeWidth) * 24) / Number(size)
        : strokeWidth;

      const accessibilityProps = title
        ? {
            accessible: true,
            accessibilityRole: 'image',
            accessibilityLabel: title,
          }
        : {
            accessible: false,
          };

      const SvgComponent = tagMapping.svg || 'svg';

      return createElement(
        SvgComponent,
        {
          ref,
          viewBox: '0 0 24 24',
          width: size,
          height: size,
          fill: 'none',
          stroke: color,
          strokeWidth: calculatedStrokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          ...accessibilityProps,
          ...rest,
        },
        ...iconNode.map(([tag, attrs], index) => {
          const TagComponent = tagMapping[tag] || tag;
          const elementAttrs: Record<string, unknown> = {
            key: `${tag}-${index}`,
            ...attrs,
          };
          if (attrs.fill === 'currentColor') {
            elementAttrs.fill = color;
          }
          if (attrs.stroke === 'currentColor') {
            elementAttrs.stroke = color;
          }
          return createElement(TagComponent, elementAttrs);
        }),
        ...(children ? [children as import('react').ReactNode] : [])
      );
    }
  );

  Component.displayName = `${name}Icon`;
  return Component;
}
