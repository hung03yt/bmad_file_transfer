import React from 'react';
import { FileData } from '@/types/file';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface FileListProps {
  files: FileData[];
  onDownload?: (file: FileData) => void;
  onDelete?: (file: FileData) => void;
  onShare?: (file: FileData) => void;
  showActions?: boolean;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getStatusBadge = (status: string) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };
  
  const labels = {
    pending: 'Chờ duyệt',
    approved: 'Đã duyệt',
    rejected: 'Từ chối',
  };
  
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
      {labels[status as keyof typeof labels]}
    </span>
  );
};

export function FileList({ 
  files, 
  onDownload, 
  onDelete, 
  onShare,
  showActions = true 
}: FileListProps) {
  if (files.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Chưa có file nào</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {files.map((file) => (
        <Card key={file.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-2xl">📄</div>
              <div>
                <p className="font-medium">{file.name}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{formatFileSize(file.size)}</span>
                  <span>•</span>
                  <span>{formatDate(file.created_at)}</span>
                  <span>•</span>
                  {getStatusBadge(file.status)}
                </div>
              </div>
            </div>
            {showActions && (
              <div className="flex items-center gap-2">
                {file.status === 'approved' && onDownload && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onDownload(file)}
                  >
                    Tải xuống
                  </Button>
                )}
                {file.status === 'pending' && onShare && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onShare(file)}
                  >
                    Chia sẻ
                  </Button>
                )}
                {onDelete && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onDelete(file)}
                  >
                    Xóa
                  </Button>
                )}
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
