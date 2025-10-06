import { ThemeProps } from '../types';

export const theme: ThemeProps = {
  Button: {
    default: {
      className:
        'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]',
    },
    variant: {
      primary: {
        className: 'bg-gray-700 hover:bg-gray-800 text-white focus-visible:ring-gray-700',
      },
      secondary: {
        className: 'bg-gray-200 hover:bg-gray-300 text-gray-800 focus-visible:ring-gray-300',
      },
      ghost: {
        className: 'bg-transparent hover:bg-gray-100 text-gray-800 focus-visible:ring-gray-200',
      },
      danger: {
        className: 'bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-600',
      },
      success: {
        className: 'bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-600',
      },
      outline: {
        className: 'border-2 border-gray-300 bg-transparent hover:bg-gray-50 text-gray-800 focus-visible:ring-gray-300',
      },
      link: {
        className: 'bg-transparent hover:underline text-blue-600 hover:text-blue-700 focus-visible:ring-blue-600 underline-offset-4',
      },
    },
  },
};
