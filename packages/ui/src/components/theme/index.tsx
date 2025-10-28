import { ThemeProps } from '../types';

export const theme: ThemeProps = {
  Button: {
    default: {
      className:
        'inline-flex items-center justify-center rounded-lg px-4 py-2 font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowedd',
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
