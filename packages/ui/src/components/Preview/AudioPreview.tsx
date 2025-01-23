import React from 'react';

export type AudioPreviewProps = {
  value: ArrayBuffer;
  onChange?: (file: ArrayBuffer) => void;
  type?: string;
};

const AudioPreview: React.FC<AudioPreviewProps> = ({ value, onChange, type }) => {
  const source = new Blob([value], { type: type });
  const url = URL.createObjectURL(source);

  return (
    <div className="h-[500px] w-[500px]">
      <audio controls className="min-w-80">
        <source src={url} type={type} />
        Your browser does not support the audio tag.
      </audio>
    </div>
  );
};

export default AudioPreview;
