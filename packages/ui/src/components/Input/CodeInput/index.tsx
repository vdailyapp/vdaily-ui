import React from 'react';
import Editor from '@monaco-editor/react';

import { InputProps } from '../Input.type';

export type CodeInputProps = InputProps<string>;

const CodeInput: React.FC<CodeInputProps> = ({ value, onChange }) => {
  return (
    <Editor
      theme="vs-dark"
      height="100%"
      width="100%"
      defaultLanguage="plaintext"
      value={value}
      onChange={(newValue) => onChange?.(newValue ?? '')}
      defaultValue=""
    />
  );
};

export default CodeInput;
