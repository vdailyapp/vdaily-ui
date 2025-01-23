import React, { memo, useEffect, useState } from 'react';

import CodeInput from '../Input/CodeInput';
import { Modal } from '../Modal';

export type TextPreviewProps = {
  isOpen: boolean;
  onClose: () => void;
  value: File;
  onSave: (file: File) => void;
};

const TextPreview: React.FC<TextPreviewProps> = ({ isOpen, onClose, value, onSave }) => {
  const [textContent, setTextContent] = useState<string>('');

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setTextContent(e.target.result as string);
    };
    reader.readAsText(value);
  }, [value]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onSave={() => {
        const newFile = new File([textContent], value.name, { type: value.type });
        onSave?.(newFile);
        onClose();
      }}
    >
      <div
        className="h-[500px]"
        style={{
          width: 'calc(100vw - 5rem)',
        }}
      >
        <CodeInput
          value={textContent}
          onChange={(value) => {
            setTextContent(value);
          }}
        ></CodeInput>
      </div>
    </Modal>
  );
};

export default memo(TextPreview);
