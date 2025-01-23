import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Image } from 'antd';
import { isEmpty } from 'lodash';
import { v4 as uuidv4 } from 'uuid';

import { Icon } from '../Icon';

export type UploadProps = {
  value?: File[];
  onChange?: (files: File[]) => void;
  isCleanAfterUpload?: boolean;
};

type FileWithDetails = {
  file: File;
  preview?: string | null; // `null` if the file can't be previewed
  id: string;
};

export const Upload: React.FC<UploadProps> = ({ value, onChange, isCleanAfterUpload }) => {
  const [files, setFiles] = useState<FileWithDetails[]>([]);

  useEffect(() => {
    if (isEmpty(files)) return;
    onChange && onChange(files.map((file) => file.file));
    if (isCleanAfterUpload) {
      setFiles([]);
    }
  }, [files]);

  const onDrop = (acceptedFiles: File[]) => {
    console.log('acceptedFiles', acceptedFiles);
    const newFiles = acceptedFiles.map((file) => ({
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      id: uuidv4(),
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) =>
      prev.filter((file) => {
        if (file.id === id && file.preview) {
          URL.revokeObjectURL(file.preview);
        }
        return file.id !== id;
      }),
    );
  };

  useEffect(() => {
    // Cleanup preview URLs on unmount
    return () => {
      files.forEach((fileWithDetails) => {
        if (fileWithDetails.preview) {
          URL.revokeObjectURL(fileWithDetails.preview);
        }
      });
    };
  }, [files]);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: true,
  });

  return (
    <div>
      <div className="rounded-lg bg-gray-200 p-3" {...getRootProps()}>
        <label
          className="flex cursor-pointer appearance-none justify-center rounded-md border border-dashed border-gray-300 bg-white px-3 py-6 text-sm transition hover:border-gray-400 focus:border-solid focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:opacity-75"
          tabIndex={0}
        >
          <span>
            <Icon name="FaUpload:fa6" />
            <span className="text-xs font-medium text-gray-600">
              Drop files to Attach, or
              <span className="text-blue-600 underline">browse</span>
            </span>
          </span>
          <input id="file-dropbox" type="file" className="sr-only" {...getInputProps()} />
        </label>
      </div>
      <div className="mt-4">
        {files.map((fileWithDetails, index) => (
          <div
            key={fileWithDetails.id}
            className="mt-2 flex items-center justify-between rounded-lg border border-gray-300 bg-white p-2 shadow"
          >
            <div className="flex items-center space-x-4">
              {fileWithDetails.preview ? (
                <Image src={fileWithDetails.preview} alt={fileWithDetails.file.name} className="h-12 w-12 rounded-md" />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gray-100">
                  <Icon name="FaFileAlt:fa5" className="h-6 w-6 text-gray-400" />
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-gray-700">{fileWithDetails.file.name}</p>
                <p className="text-xs text-gray-500">{(fileWithDetails.file.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            <button
              onClick={() => removeFile(fileWithDetails.id)}
              className="rounded-md p-1 text-red-600 hover:bg-red-100"
            >
              <Icon name="FaTrash:fa6" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
