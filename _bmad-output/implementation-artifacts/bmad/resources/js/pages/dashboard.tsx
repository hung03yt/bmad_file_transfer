import React from 'react';
import { FileData } from '@/types/file';

interface DashboardPageProps {
  user: {
    id: number;
    name: string;
    email: string;
  };
  stats: {
    totalFiles: number;
    pendingFiles: number;
    approvedFiles: number;
    rejectedFiles: number;
  };
  recentFiles: FileData[];
}

export default function DashboardPage({ user, stats, recentFiles }: DashboardPageProps) {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Chào, {user.name}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card rounded-lg p-6">
          <div className="text-2xl mb-2">📁</div>
          <p className="text-sm text-muted-foreground">Tổng số file</p>
          <p className="text-3xl font-bold">{stats.totalFiles}</p>
        </div>
        <div className="bg-card rounded-lg p-6">
          <div className="text-2xl mb-2">⏳</div>
          <p className="text-sm text-muted-foreground">Chờ duyệt</p>
          <p className="text-3xl font-bold">{stats.pendingFiles}</p>
        </div>
        <div className="bg-card rounded-lg p-6">
          <div className="text-2xl mb-2">✅</div>
          <p className="text-sm text-muted-foreground">Đã duyệt</p>
          <p className="text-3xl font-bold">{stats.approvedFiles}</p>
        </div>
        <div className="bg-card rounded-lg p-6">
          <div className="text-2xl mb-2">❌</div>
          <p className="text-sm text-muted-foreground">Từ chối</p>
          <p className="text-3xl font-bold">{stats.rejectedFiles}</p>
        </div>
      </div>

      {/* Recent Files */}
      <div className="bg-card rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">File gần đây</h2>
        {recentFiles.length === 0 ? (
          <p className="text-muted-foreground">Chưa có file nào</p>
        ) : (
          <div className="space-y-2">
            {recentFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(file.created_at).toLocaleDateString('vi-VN')}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  file.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  file.status === 'approved' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {file.status === 'pending' && 'Chờ duyệt'}
                  {file.status === 'approved' && 'Đã duyệt'}
                  {file.status === 'rejected' && 'Từ chối'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
