import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useDropzone, FileRejection, Accept } from 'react-dropzone-esm';
import { v4 as uuidv4 } from 'uuid';

import { Icon } from '../../Icon';
import { Preview } from '../../Preview/Preview';
import { InputProps } from '../Input.type';
import { Button } from '../../Button';

export interface FileInputProps extends Omit<InputProps<File | File[] | null>, 'value'> {
  /**
   * Current value of the input
   */
  value?: File | File[] | null;
  /**
   * Accepted file types (e.g., { 'image/*': [], 'application/pdf': ['.pdf'] })
   */
  accept?: Accept;
  /**
   * Allow multiple file selection
   */
  multiple?: boolean;
  /**
   * Maximum file size in bytes
   */
  maxSize?: number;
  /**
   * Maximum number of files allowed
   */
  maxFiles?: number;
  /**
   * Clear files after successful upload
   */
  clearOnUpload?: boolean;
  /**
   * Custom error messages
   */
  errorMessages?: {
    maxSize?: string;
    maxFiles?: string;
    fileType?: string;
  };
}

interface FileWithDetails {
  file: File;
  preview?: string | null;
  id: string;
  error?: string;
}

const FileInput = ({
  value,
  onChange,
  accept,
  multiple = true,
  maxSize,
  maxFiles,
  clearOnUpload = false,
  errorMessages,
  ...props
}: FileInputProps) => {
  const [files, setFiles] = useState<FileWithDetails[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  // Cleanup function for file previews
  const cleanupPreviews = useCallback((filesToClean: FileWithDetails[]) => {
    filesToClean.forEach((file) => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
  }, []);

  // Handle file changes
  useEffect(() => {
    const validFiles = files.filter((f) => !f.error).map((file) => file.file);
    onChange?.(multiple ? validFiles : validFiles[0] || null);

    // Cleanup if clearOnUpload is true and files were successfully processed
    if (clearOnUpload && validFiles.length > 0) {
      cleanupPreviews(files);
      setFiles([]);
    }
  }, [files, multiple, clearOnUpload, onChange, cleanupPreviews]);

  // Cleanup on unmount
  useEffect(() => {
    return () => cleanupPreviews(files);
  }, [files, cleanupPreviews]);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      const newErrors: string[] = [];

      // Handle rejected files
      rejectedFiles.forEach((rejection) => {
        rejection.errors.forEach((error) => {
          switch (error.code) {
            case 'file-too-large':
              newErrors.push(
                errorMessages?.maxSize ||
                  `File ${rejection.file.name} is larger than ${
                    maxSize ? Math.round(maxSize / 1024 / 1024) : 'allowed'
                  } MB`,
              );
              break;
            case 'file-invalid-type':
              newErrors.push(errorMessages?.fileType || `File ${rejection.file.name} has an invalid file type`);
              break;
            default:
              newErrors.push(`Error with file ${rejection.file.name}: ${error.message}`);
          }
        });
      });

      // Check maxFiles limit
      if (maxFiles && files.length + acceptedFiles.length > maxFiles) {
        newErrors.push(errorMessages?.maxFiles || `Maximum number of files allowed is ${maxFiles}`);
        setErrors(newErrors);
        return;
      }

      setErrors(newErrors);

      // Process accepted files
      const newFiles = acceptedFiles.map((file) => ({
        file,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
        id: uuidv4(),
      }));

      setFiles((prev) => {
        // Filter out duplicates based on file name and size
        const uniqueFiles = newFiles.filter(
          (newFile) =>
            !prev.some(
              (existingFile) =>
                existingFile.file.name === newFile.file.name && existingFile.file.size === newFile.file.size,
            ),
        );
        return [...prev, ...uniqueFiles];
      });
    },
    [files.length, maxFiles, errorMessages],
  );

  const removeFile = useCallback((id: string) => {
    setFiles((prev) =>
      prev.filter((file) => {
        if (file.id === id && file.preview) {
          URL.revokeObjectURL(file.preview);
        }
        return file.id !== id;
      }),
    );
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize,
  });

  const dropzoneClassName = useMemo(
    () =>
      `rounded-lg border-2 border-dashed p-4 transition-colors ${
        isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:border-gray-400'
      }`,
    [isDragActive],
  );

  return (
    <div className="space-y-4">
      <div className={dropzoneClassName} {...getRootProps()}>
        <input {...(getInputProps() as React.InputHTMLAttributes<HTMLInputElement>)} />
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <Icon name="FaUpload:fa6" className={`h-8 w-8 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
          <div className="text-sm text-gray-600">
            {isDragActive ? (
              <p>Drop the files here</p>
            ) : (
              <p>
                Drag & drop files here, or <span className="text-blue-500 hover:text-blue-700">browse</span>
              </p>
            )}
          </div>
          {maxSize && <p className="text-xs text-gray-500">Max file size: {Math.round(maxSize / 1024 / 1024)}MB</p>}
        </div>
      </div>

      {/* Error messages */}
      {errors.length > 0 && (
        <div className="rounded-md bg-red-50 p-3">
          <ul className="list-inside list-disc space-y-1 text-sm text-red-600">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* File previews */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((item) => (
            <div key={item.id} className="group relative flex flex-row space-x-2 items-center">
              <Preview
                file={item.file}
                onChange={(file) => {
                  setFiles((prev) => prev.map((f) => (f.id === item.id ? { ...f, file, preview: f.preview } : f)));
                }}
              />
              <Button
                type="button"
                variant="ghost"
                onClick={() => removeFile(item.id)}
                className="inline-block rounded-full text-red-600 items-center justify-center"
                aria-label="Remove file"
              >
                <Icon name="Trash" className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { FileInput };
