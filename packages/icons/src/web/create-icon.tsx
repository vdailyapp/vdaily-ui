import { createElement, forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { IconNode, WebIconProps } from '../types.js';

export function createWebIcon(
  name: string,
  iconNode: IconNode
): ForwardRefExoticComponent<WebIconProps & RefAttributes<SVGSVGElement>> {
  const Component = forwardRef<SVGSVGElement, WebIconProps>(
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
            role: 'img',
            'aria-label': title,
          }
        : {
            'aria-hidden': true,
          };

      return createElement(
        'svg',
        {
          ref,
          xmlns: 'http://www.w3.org/2000/svg',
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
        title ? createElement('title', { key: 'svg-title' }, title) : null,
        ...iconNode.map(([tag, attrs], index) => {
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
          return createElement(tag, elementAttrs);
        }),
        children
      );
    }
  );

  Component.displayName = `${name}Icon`;
  return Component;
}
