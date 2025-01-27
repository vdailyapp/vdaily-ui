import { ThemeProps } from '../types';

export const theme: ThemeProps = {
  Button: {
    default: {
      className:
        'inline-flex items-center justify-center rounded-2xl font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
    },
    variant: {
      primary: {
        className: 'bg-gray-700 hover:bg-gray-800 text-white',
      },
      secondary: {
        className: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
      },
      ghost: {
        className: 'bg-transparent hover:bg-gray-100 text-gray-800',
      },
      danger: {
        className: 'bg-red-600 hover:bg-red-700 text-white',
      },
      success: {
        className: 'bg-green-600 hover:bg-green-700 text-white',
      },
    },
  },
};
