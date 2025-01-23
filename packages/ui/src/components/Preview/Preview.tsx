import React, { useEffect, useState } from 'react';
import moment from 'moment';

import { Icon } from '../Icon';

import AudioPreview from './AudioPreview';
import ImagePreview from './ImagePreview';
import TextPreview from './TextPreview';

export type PreviewProps = {
  file: File;
  onChange?: (file: File) => void;
};

export const Preview: React.FC<PreviewProps> = ({ file, onChange }) => {
  const [content, setContent] = useState<string>('');
  const [openPreview, setOpenPreview] = useState<boolean>(false);
  const [thumbnail, setThumbnail] = useState<string>('');
  const [editContent, setEditContent] = useState<string>('');
  const [bufferContent, setBufferContent] = useState<ArrayBuffer>();

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setBufferContent(e.target.result as ArrayBuffer);
      }
    };
    reader.readAsArrayBuffer(file);
  }, [file]);

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setContent(e.target.result as string);
      }
    };
    if (file.type.startsWith('image/')) {
      reader.onload = (e) => {
        if (e.target?.result) {
          setThumbnail(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
      return;
    }
    if (file.type.startsWith('video/') || file.type.startsWith('audio/')) {
      reader.onload = (e) => {
        if (e.target?.result) {
          setThumbnail(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    reader.readAsText(file);
  }, [file]);

  const handleSave = () => {
    if (!bufferContent) return;
    // Create a new Blob object with the updated content
    const updatedBlob = new Blob([bufferContent], { type: file.type });

    // Create a new File object with the same name as the original
    const newFile = new File([updatedBlob], file.name + moment().unix(), { type: file.type });

    onChange?.(newFile);
    console.log('Updated file:', newFile);
  };

  useEffect(() => {
    setEditContent(content);
  }, [content]);

  const renderPreview = () => {
    if (file.type.startsWith('image/')) {
      return (
        <ImagePreview
          isOpen={openPreview}
          onClose={() => setOpenPreview(false)}
          value={file}
          onSave={(file) => {
            onChange?.(file);
          }}
        />
      );
    }

    if (file.type.startsWith('video/')) {
      return (
        <video controls className="h-full w-full rounded-lg">
          <source src={thumbnail} type={file.type} />
          Your browser does not support the video tag.
        </video>
      );
    }

    if (file.type.startsWith('audio/')) {
      if (!bufferContent) return null;
      return <AudioPreview value={bufferContent} onChange={(file) => {}} type={file.type} />;
    }

    return (
      <TextPreview
        isOpen={openPreview}
        onClose={() => setOpenPreview(false)}
        value={file}
        onSave={(file) => {
          onChange?.(file);
        }}
      />
    );
  };

  return (
    <div className="mt-2 flex items-center justify-between rounded-lg border border-gray-300 bg-white p-2 shadow">
      <div className="flex items-center space-x-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-md bg-gray-100"
          onClick={() => {
            setOpenPreview(true);
          }}
        >
          {thumbnail ? (
            <img src={thumbnail} alt={file.name} className="h-12 w-12 rounded-md" />
          ) : (
            <Icon name="FaFileAlt:fa5" className="h-6 w-6 text-gray-400" />
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-gray-700">{file.name}</p>
          <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
        </div>
      </div>
      {renderPreview()}
    </div>
  );
};
