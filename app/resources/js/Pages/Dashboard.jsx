import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, stats, recentFiles }) {
    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN');
    };

    const getStatusBadge = (status) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
        };
        
        const labels = {
            pending: 'Pending',
            approved: 'Approved',
            rejected: 'Rejected',
        };
        
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
                {labels[status]}
            </span>
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* Welcome Message */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg mb-6">
                        <div className="p-6 text-gray-900">
                            Welcome back, <strong>{auth.user.name}</strong>!
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-2xl mb-2">📁</div>
                            <p className="text-sm text-gray-500">Total Files</p>
                            <p className="text-3xl font-bold">{stats?.totalFiles || 0}</p>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-2xl mb-2">⏳</div>
                            <p className="text-sm text-gray-500">Pending</p>
                            <p className="text-3xl font-bold text-yellow-600">{stats?.pendingFiles || 0}</p>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-2xl mb-2">✅</div>
                            <p className="text-sm text-gray-500">Approved</p>
                            <p className="text-3xl font-bold text-green-600">{stats?.approvedFiles || 0}</p>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-2xl mb-2">❌</div>
                            <p className="text-sm text-gray-500">Rejected</p>
                            <p className="text-3xl font-bold text-red-600">{stats?.rejectedFiles || 0}</p>
                        </div>
                    </div>

                    {/* Recent Files */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold mb-4">Recent Files</h3>
                            {!recentFiles || recentFiles.length === 0 ? (
                                <p className="text-gray-500">No files yet. Upload your first file!</p>
                            ) : (
                                <div className="space-y-3">
                                    {recentFiles.map((file) => (
                                        <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">📄</span>
                                                <div>
                                                    <p className="font-medium">{file.name}</p>
                                                    <p className="text-sm text-gray-500">
                                                        {formatFileSize(file.size)} • {formatDate(file.created_at)}
                                                    </p>
                                                </div>
                                            </div>
                                            {getStatusBadge(file.status)}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
