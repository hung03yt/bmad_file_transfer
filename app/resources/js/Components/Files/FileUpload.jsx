import { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function FileUpload({ maxSize = 500 }) {
    const { data, setData, post, processing, errors } = useForm({
        file: null,
    });
    
    const [dragActive, setDragActive] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const validateFile = (file) => {
        const maxBytes = maxSize * 1024 * 1024;
        if (file.size > maxBytes) {
            return `File size exceeds ${maxSize}MB limit`;
        }
        return null;
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        const files = e.dataTransfer.files;
        if (files && files[0]) {
            const error = validateFile(files[0]);
            if (error) {
                alert(error);
                return;
            }
            setData('file', files[0]);
        }
    };

    const handleChange = (e) => {
        const files = e.target.files;
        if (files && files[0]) {
            const error = validateFile(files[0]);
            if (error) {
                alert(error);
                return;
            }
            setData('file', files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!data.file) {
            alert('Please select a file first');
            return;
        }

        post('/files', {
            forceFormData: true,
            onProgress: (progress) => {
                setUploadProgress(progress.percentage);
            },
            onSuccess: () => {
                setData('file', null);
                setUploadProgress(0);
            },
        });
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <div className="bg-white rounded-lg border p-6">
            <h2 className="text-lg font-semibold mb-4">Upload File</h2>
            
            <form onSubmit={handleSubmit}>
                <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                        dragActive 
                            ? 'border-blue-500 bg-blue-50' 
                            : 'border-gray-300 hover:border-gray-400'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                >
                    <div className="flex flex-col items-center gap-4">
                        <div className="text-4xl">📁</div>
                        <div>
                            <p className="text-gray-700">
                                Drag and drop file here or click to select
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                Maximum file size: {maxSize}MB
                            </p>
                        </div>
                        
                        {data.file && (
                            <div className="bg-blue-50 rounded-lg p-3 w-full max-w-md">
                                <p className="font-medium text-gray-700">{data.file.name}</p>
                                <p className="text-sm text-gray-500">{formatFileSize(data.file.size)}</p>
                            </div>
                        )}
                        
                        <input
                            type="file"
                            className="hidden"
                            id="file-upload"
                            onChange={handleChange}
                            disabled={processing}
                        />
                        
                        <label
                            htmlFor="file-upload"
                            className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                            Select File
                        </label>
                    </div>
                </div>

                {errors.file && (
                    <p className="text-red-500 text-sm mt-2">{errors.file}</p>
                )}

                {uploadProgress > 0 && uploadProgress < 100 && (
                    <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                                className="bg-blue-600 h-2 rounded-full transition-all" 
                                style={{ width: `${uploadProgress}%` }}
                            ></div>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">Uploading... {uploadProgress}%</p>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={!data.file || processing}
                    className="mt-4 w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {processing ? 'Uploading...' : 'Upload File'}
                </button>
            </form>
        </div>
    );
}
