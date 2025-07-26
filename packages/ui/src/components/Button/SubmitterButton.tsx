import React from 'react';

import { cn } from '../utils';

import { Button } from './Button';

export type SubmitterButtonProps = {
  onOk?: () => void;
  onCancel?: () => void;
  okTitle?: string;
  cancelTitle?: string;
  className?: string;
};

export const SubmitterButton: React.FC<SubmitterButtonProps> = ({
  onOk,
  onCancel,
  okTitle = 'Done',
  cancelTitle = 'Cancel',
  className,
}) => {
  return (
    <div className={cn('flex items-stretch justify-center flex-row space-x-3 py-3 w-full', className)}>
      {!!cancelTitle && (
        <Button variant="secondary" className="flex-1 hover:bg-gray-10 bg-gray-100 text-gray-700" onClick={onCancel}>
          {cancelTitle}
        </Button>
      )}
      {!!okTitle && (
        <Button variant="primary" className="flex-1" type='submit' onClick={onOk}>
          {okTitle}
        </Button>
      )}
    </div>
  );
};
