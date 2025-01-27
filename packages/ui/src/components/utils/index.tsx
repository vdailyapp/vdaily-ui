import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
export * from './file';
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
