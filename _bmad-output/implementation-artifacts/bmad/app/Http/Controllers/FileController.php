<?php

namespace App\Http\Controllers;

use App\Models\File;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Services\FileService;

/**
 * File Controller
 * 
 * Handles file upload, download, delete and listing operations.
 */
class FileController extends Controller
{
    protected FileService $fileService;

    public function __construct(FileService $fileService)
    {
        $this->fileService = $fileService;
    }

    /**
     * Display a listing of user's files.
     */
    public function index(Request $request)
    {
        $files = $this->fileService->getUserFiles(
            $request->user(),
            $request->get('status'),
            $request->get('search'),
            $request->get('sort', 'created_at'),
            $request->get('direction', 'desc')
        );

        return inertia('files/index', [
            'files' => $files,
        ]);
    }

    /**
     * Store a newly uploaded file.
     */
    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:512000', // 500MB max
        ]);

        $file = $this->fileService->uploadFile($request->user(), $request->file('file'));

        return redirect()->route('files.index')
            ->with('success', 'File uploaded successfully. Pending approval.');
    }

    /**
     * Download a file.
     */
    public function download(Request $request, File $file)
    {
        // Check if user can download
        if (!$this->fileService->canDownload($request->user(), $file)) {
            abort(403, 'You do not have permission to download this file.');
        }

        return $this->fileService->downloadFile($file);
    }

    /**
     * Remove a file.
     */
    public function destroy(Request $request, File $file)
    {
        if (!$this->fileService->canDelete($request->user(), $file)) {
            abort(403, 'You do not have permission to delete this file.');
        }

        $this->fileService->deleteFile($file);

        return redirect()->route('files.index')
            ->with('success', 'File deleted successfully.');
    }

    /**
     * Share a file with another user.
     */
    public function share(Request $request, File $file)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $this->fileService->shareFile($file, $request->user_id);

        return redirect()->route('files.index')
            ->with('success', 'File shared successfully.');
    }
}
