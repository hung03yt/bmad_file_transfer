import React, { useState } from 'react';
import { FileUpload } from '@/components/files/file-upload';
import { FileList } from '@/components/files/file-list';
import { useUploadFile, useDeleteFile, useDownloadFile } from '@/hooks/use-files';
import { FileData } from '@/types/file';

interface FilesPageProps {
  files: FileData[];
  auth: {
    user: {
      id: number;
      name: string;
      email: string;
    };
  };
}

export default function FilesPage({ files, auth }: FilesPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  
  const uploadFile = useUploadFile();
  const deleteFile = useDeleteFile();
  const downloadFile = useDownloadFile();

  const handleUpload = async (file: File) => {
    try {
      await uploadFile.mutateAsync(file);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  const handleDelete = async (file: FileData) => {
    if (confirm(`Are you sure you want to delete "${file.name}"?`)) {
      try {
        await deleteFile.mutateAsync(file);
      } catch (error) {
        console.error('Delete failed:', error);
      }
    }
  };

  const handleDownload = async (file: FileData) => {
    try {
      await downloadFile.mutateAsync(file);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const filteredFiles = files.filter((file) => {
    if (activeTab === 'all') return true;
    return file.status === activeTab;
  });

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Quản lý File</h1>
        <p className="text-muted-foreground">Chào, {auth.user.name}</p>
      </div>

      <div className="grid gap-6">
        {/* Upload Section */}
        <div className="bg-card rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Tải lên file mới</h2>
          <FileUpload
            onUpload={handleUpload}
            isUploading={uploadFile.isPending}
            maxSize={500}
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 border-b">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((tab) => (
            <button
              key={tab}
              className={`px-4 py-2 border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'all' && 'Tất cả'}
              {tab === 'pending' && 'Chờ duyệt'}
              {tab === 'approved' && 'Đã duyệt'}
              {tab === 'rejected' && 'Từ chối'}
            </button>
          ))}
        </div>

        {/* File List */}
        <div>
          <FileList
            files={filteredFiles}
            onDownload={handleDownload}
            onDelete={handleDelete}
            showActions={true}
          />
        </div>
      </div>
    </div>
  );
}
