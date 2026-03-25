<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\File;
use App\Services\FileService;
use Illuminate\Http\Request;

/**
 * File Moderation Controller
 * 
 * Handles admin moderation actions for files (approve/reject).
 */
class FileModerationController extends Controller
{
    protected FileService $fileService;

    public function __construct(FileService $fileService)
    {
        $this->fileService = $fileService;
    }

    /**
     * Display pending files for moderation.
     */
    public function pending(Request $request)
    {
        $files = File::with('user')
            ->pending()
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return inertia('admin/pending-files', [
            'files' => $files,
        ]);
    }

    /**
     * Display all files with filtering.
     */
    public function all(Request $request)
    {
        $files = File::with('user', 'approver')
            ->when($request->status, fn($query, $status) => $query->where('status', $status))
            ->when($request->search, fn($query, $search) => $query->where('name', 'like', "%{$search}%"))
            ->orderBy($request->get('sort', 'created_at'), $request->get('direction', 'desc'))
            ->paginate(20);

        return inertia('admin/all-files', [
            'files' => $files,
        ]);
    }

    /**
     * Approve a file.
     */
    public function approve(Request $request, File $file)
    {
        $request->validate([
            'comment' => 'nullable|string|max:500',
        ]);

        $this->fileService->approveFile($file, $request->user(), $request->get('comment'));

        return redirect()->back()
            ->with('success', 'File approved successfully.');
    }

    /**
     * Reject a file.
     */
    public function reject(Request $request, File $file)
    {
        $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $this->fileService->rejectFile($file, $request->user(), $request->reason);

        return redirect()->back()
            ->with('success', 'File rejected.');
    }

    /**
     * Bulk approve files.
     */
    public function bulkApprove(Request $request)
    {
        $request->validate([
            'file_ids' => 'required|array',
            'file_ids.*' => 'exists:files,id',
        ]);

        $files = File::whereIn('id', $request->file_ids)->pending()->get();

        foreach ($files as $file) {
            $this->fileService->approveFile($file, $request->user());
        }

        return redirect()->back()
            ->with('success', 'Files approved successfully.');
    }

    /**
     * Bulk reject files.
     */
    public function bulkReject(Request $request)
    {
        $request->validate([
            'file_ids' => 'required|array',
            'file_ids.*' => 'exists:files,id',
            'reason' => 'required|string|max:500',
        ]);

        $files = File::whereIn('id', $request->file_ids)->pending()->get();

        foreach ($files as $file) {
            $this->fileService->rejectFile($file, $request->user(), $request->reason);
        }

        return redirect()->back()
            ->with('success', 'Files rejected.');
    }
}
