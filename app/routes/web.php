<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\FileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Admin\FileModerationController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

// File Management Routes
Route::middleware(['auth', 'verified'])->group(function () {
    // User file routes
    Route::get('/files', [FileController::class, 'index'])->name('files.index');
    Route::post('/files', [FileController::class, 'store'])->name('files.store');
    Route::get('/files/{file}/download', [FileController::class, 'download'])->name('files.download');
    Route::delete('/files/{file}', [FileController::class, 'destroy'])->name('files.destroy');
    Route::post('/files/{file}/share', [FileController::class, 'share'])->name('files.share');
});

// Admin Moderation Routes
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::get('/admin/pending-files', [FileModerationController::class, 'pending'])->name('admin.pending-files');
    Route::get('/admin/files', [FileModerationController::class, 'all'])->name('admin.files');
    Route::post('/admin/files/{file}/approve', [FileModerationController::class, 'approve'])->name('admin.files.approve');
    Route::post('/admin/files/{file}/reject', [FileModerationController::class, 'reject'])->name('admin.files.reject');
    Route::post('/admin/files/bulk-approve', [FileModerationController::class, 'bulkApprove'])->name('admin.files.bulk-approve');
    Route::post('/admin/files/bulk-reject', [FileModerationController::class, 'bulkReject'])->name('admin.files.bulk-reject');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
