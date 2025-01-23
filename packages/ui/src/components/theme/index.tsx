import { ThemeProps } from '../types';

export const theme: ThemeProps = {
  Button: {
    default: {},
    variant: {
      primary: {
        title: 'Primary Button',
        onClick: () => console.log('Primary Button Clicked'),
        className: 'hover:bg-gray-10 bg-gray-100 text-gray-700',
      },
      secondary: {
        title: 'Secondary Button',
      },
      secondary2: {
        title: 'Secondary Button',
      },
      ghost: {
        className: 'hover:bg-gray-100 text-gray-700 border-none bg-transparent px-3 w-auto ',
      },
    },
  },
};
