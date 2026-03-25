<?php

namespace App\Services;

use App\Models\Notification;
use App\Models\User;

/**
 * Notification Service
 * 
 * Handles real-time and database notifications for file events.
 */
class NotificationService
{
    /**
     * Create and store a notification.
     */
    public function createNotification(
        User $user,
        string $type,
        string $title,
        string $message,
        ?array $data = null
    ): Notification {
        return Notification::create([
            'user_id' => $user->id,
            'type' => $type,
            'title' => $title,
            'message' => $message,
            'data' => $data,
        ]);
    }

    /**
     * Send notification to user.
     */
    public function notify(User $user, string $type, string $title, string $message, ?array $data = null): Notification
    {
        $notification = $this->createNotification($user, $type, $title, $message, $data);
        
        // Broadcast event for real-time notification
        broadcast(new \App\Events\NotificationSent($user, $notification))->toOthers();
        
        return $notification;
    }

    /**
     * Notify user when their file is approved.
     */
    public function notifyFileApproved(User $user, $file): Notification
    {
        return $this->notify(
            $user,
            'file_approved',
            'File Approved',
            "Your file '{$file->name}' has been approved.",
            [
                'file_id' => $file->id,
                'file_name' => $file->name,
            ]
        );
    }

    /**
     * Notify user when their file is rejected.
     */
    public function notifyFileRejected(User $user, $file, string $reason): Notification
    {
        return $this->notify(
            $user,
            'file_rejected',
            'File Rejected',
            "Your file '{$file->name}' has been rejected. Reason: {$reason}",
            [
                'file_id' => $file->id,
                'file_name' => $file->name,
                'reason' => $reason,
            ]
        );
    }

    /**
     * Notify admins when a new file is uploaded.
     */
    public function notifyAdminsOfUpload($file): void
    {
        $admins = User::role('admin')->get();
        
        foreach ($admins as $admin) {
            $this->notify(
                $admin,
                'file_uploaded',
                'New File Uploaded',
                "User '{$file->user->name}' uploaded '{$file->name}' and needs approval.",
                [
                    'file_id' => $file->id,
                    'user_id' => $file->user_id,
                ]
            );
        }
    }

    /**
     * Get user's unread notifications.
     */
    public function getUnreadNotifications(User $user): \Illuminate\Database\Eloquent\Collection
    {
        return $user->notifications()
            ->where('is_read', false)
            ->orderBy('created_at', 'desc')
            ->get();
    }

    /**
     * Mark notification as read.
     */
    public function markAsRead(Notification $notification): void
    {
        $notification->update(['is_read' => true]);
    }

    /**
     * Mark all notifications as read for a user.
     */
    public function markAllAsRead(User $user): void
    {
        $user->notifications()->where('is_read', false)->update(['is_read' => true]);
    }
}
