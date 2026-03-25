import React from 'react';
import { Button } from './ui/button';

interface FileUploadProps {
  onUpload: (file: File) => void;
  isUploading?: boolean;
  maxSize?: number; // in MB
  acceptedTypes?: string[];
}

export function FileUpload({ 
  onUpload, 
  isUploading = false,
  maxSize = 500,
  acceptedTypes = ['*']
}: FileUploadProps) {
  const [dragActive, setDragActive] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateFile = (file: File): boolean => {
    const maxBytes = maxSize * 1024 * 1024;
    if (file.size > maxBytes) {
      setError(`File size exceeds ${maxSize}MB limit`);
      return false;
    }
    setError(null);
    return true;
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (validateFile(file)) {
        onUpload(file);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const file = files[0];
      if (validateFile(file)) {
        onUpload(file);
      }
    }
  };

  return (
    <div className="w-full">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive 
            ? 'border-primary bg-primary/5' 
            : 'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="text-4xl">📁</div>
          <div>
            <p className="text-lg font-medium">
              Kéo thả file vào đây hoặc bấm để chọn
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Tối đa {maxSize}MB
            </p>
          </div>
          <input
            type="file"
            className="hidden"
            id="file-upload"
            onChange={handleChange}
            accept={acceptedTypes.join(',')}
            disabled={isUploading}
          />
          <label htmlFor="file-upload">
            <Button type="button" disabled={isUploading} asChild>
              <span>{isUploading ? 'Đang tải...' : 'Chọn file'}</span>
            </Button>
          </label>
        </div>
      </div>
      {error && (
        <p className="text-sm text-destructive mt-2">{error}</p>
      )}
    </div>
  );
}
