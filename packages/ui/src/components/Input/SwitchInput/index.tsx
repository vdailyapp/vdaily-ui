import React from 'react';
import { motion } from 'motion/react';

import { cn } from '../../utils';
import { InputProps } from '../Input.type';

export type SwitchInputProps = InputProps<boolean>;
export const SwitchInput: React.FC<SwitchInputProps> = ({ value, onChange }) => {
  return (
    <div
      onClick={() => onChange?.(!value)}
      className={cn(
        `flex h-8 w-16 cursor-pointer items-center rounded-full p-1 transition-colors duration-300 ease-in-out`,
        value ? 'bg-blue-500' : 'bg-gray-400',
      )}
    >
      <motion.div
        className={`
          h-6 w-6 rounded-full bg-white shadow-md
        `}
        animate={{
          x: value ? 32 : 0,
          transition: {
            type: 'spring',
            stiffness: 300,
            damping: 20,
          },
        }}
      />
    </div>
  );
};
