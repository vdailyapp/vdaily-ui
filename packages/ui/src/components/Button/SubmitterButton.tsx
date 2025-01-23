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
    <div className={cn('flex flex-row space-x-3 py-3 w-full', className)}>
      {!!cancelTitle && (
        <Button className="hover:bg-gray-10 bg-gray-100 text-gray-700" onClick={onCancel}>
          {cancelTitle}
        </Button>
      )}
      {!!okTitle && (
        <Button className="0" onClick={onOk}>
          {okTitle}
        </Button>
      )}
    </div>
  );
};
