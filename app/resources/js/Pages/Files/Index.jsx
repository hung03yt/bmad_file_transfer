import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import FileUpload from '@/Components/Files/FileUpload';
import FileList from '@/Components/Files/FileList';

export default function FilesIndex({ auth, files }) {
    const [activeTab, setActiveTab] = useState('all');

    const filteredFiles = files.filter((file) => {
        if (activeTab === 'all') return true;
        return file.status === activeTab;
    });

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">File Management</h2>}
        >
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* Upload Section */}
                    <FileUpload />

                    {/* Filter Tabs */}
                    <div className="bg-white rounded-lg border p-4">
                        <div className="flex gap-2 border-b pb-3">
                            {(['all', 'pending', 'approved', 'rejected']).map((tab) => (
                                <button
                                    key={tab}
                                    className={`px-4 py-2 rounded-lg transition-colors ${
                                        activeTab === tab
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab === 'all' && 'All'}
                                    {tab === 'pending' && 'Pending'}
                                    {tab === 'approved' && 'Approved'}
                                    {tab === 'rejected' && 'Rejected'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* File List */}
                    <FileList 
                        files={filteredFiles} 
                        showActions={true}
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
