import { get, merge } from 'lodash';

import { theme } from '../theme';
import { ComponentKeys } from '../types';

export const useThemeProps = ({ name, props }: { name: ComponentKeys; props: any }) => {
  if (!theme?.[name]) return;
  const variant = props.variant || 'default';

  const defaultProps = get(theme, `${name}.default`);

  if (variant) {
    const resProps = get(theme, `${name}.variant.${variant}`);
    return merge({}, defaultProps, resProps, props);
  }

  return merge({}, defaultProps, props);
};
