import React, { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { v4 as uuidv4 } from 'uuid';

import { Icon } from '../../Icon';
import { Preview } from '../../Preview/Preview';
import { InputProps } from '../Input.type';

export type FileInputProps = InputProps<File | File[] | null> & {
  accept?: string;
};

type FileWithDetails = {
  file: File;
  preview?: string | null; // `null` if the file can't be previewed
  id: string;
};

export const FileInput: React.FC<FileInputProps> = ({ value, onChange, accept, ...props }) => {
  const [files, setFiles] = useState<FileWithDetails[]>([]);

  useEffect(() => {
    onChange?.(files.map((file) => file.file));
  }, [files]);

  const onDrop = (acceptedFiles: File[]) => {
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
          <span className="flex flex-row space-x-2">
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
        {files.map((item) => {
          return (
            <Preview
              key={item.id}
              file={item.file}
              onChange={(file) => {
                const newFiles = files.map((f) => {
                  if (f.id === item.id) {
                    return { file, preview: f.preview, id: f.id };
                  }
                  return f;
                });
                setFiles(newFiles);
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
