<?php

namespace App\Services;

use App\Models\File;
use App\Models\User;
use App\Events\FileUploaded;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * File Service
 * 
 * Handles all file-related business logic including upload, download, delete, and sharing.
 */
class FileService
{
    /**
     * Upload a new file.
     */
    public function uploadFile(User $user, UploadedFile $uploadedFile): File
    {
        $path = $uploadedFile->store('files/' . $user->id, 'public');
        
        $file = File::create([
            'user_id' => $user->id,
            'name' => $uploadedFile->getClientOriginalName(),
            'path' => $path,
            'mime_type' => $uploadedFile->getMimeType(),
            'size' => $uploadedFile->getSize(),
            'status' => 'pending',
        ]);

        // Dispatch event for real-time notification
        event(new FileUploaded($file));

        return $file;
    }

    /**
     * Get user's files with optional filtering.
     */
    public function getUserFiles(
        User $user,
        ?string $status = null,
        ?string $search = null,
        string $sort = 'created_at',
        string $direction = 'desc'
    ) {
        $query = $user->files()->with('user');

        if ($status) {
            $query->where('status', $status);
        }

        if ($search) {
            $query->where('name', 'like', "%{$search}%");
        }

        return $query->orderBy($sort, $direction)->get();
    }

    /**
     * Get files shared with the user.
     */
    public function getSharedFiles(User $user)
    {
        // Implementation depends on file sharing model
        return collect([]);
    }

    /**
     * Check if user can download a file.
     */
    public function canDownload(User $user, File $file): bool
    {
        // User can download their own approved files
        if ($file->user_id === $user->id && $file->isApproved()) {
            return true;
        }

        // Admin can download any approved file
        if ($user->isAdmin() && $file->isApproved()) {
            return true;
        }

        // Check if file is shared with user (implementation depends on sharing model)
        return false;
    }

    /**
     * Download a file.
     */
    public function downloadFile(File $file)
    {
        return Storage::disk('public')->download($file->path, $file->name);
    }

    /**
     * Check if user can delete a file.
     */
    public function canDelete(User $user, File $file): bool
    {
        // User can delete their own pending files
        if ($file->user_id === $user->id && $file->isPending()) {
            return true;
        }

        // Admin can delete any file
        return $user->isAdmin();
    }

    /**
     * Delete a file.
     */
    public function deleteFile(File $file): void
    {
        // Delete from storage
        Storage::disk('public')->delete($file->path);
        
        // Delete from database
        $file->delete();
    }

    /**
     * Share a file with another user.
     */
    public function shareFile(File $file, int $userId): void
    {
        // Implementation depends on file sharing model
        // This would create a file_share record
    }

    /**
     * Approve a file.
     */
    public function approveFile(File $file, User $approver): void
    {
        $file->update([
            'status' => 'approved',
            'approved_by' => $approver->id,
            'approved_at' => now(),
        ]);

        // Dispatch event for notification
        event(new \App\Events\FileApproved($file));
    }

    /**
     * Reject a file.
     */
    public function rejectFile(File $file, User $approver, string $reason): void
    {
        $file->update([
            'status' => 'rejected',
            'approved_by' => $approver->id,
            'rejection_reason' => $reason,
        ]);

        // Dispatch event for notification
        event(new \App\Events\FileRejected($file));
    }
}
