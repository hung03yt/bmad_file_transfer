<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\File;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Get file stats
        $stats = [
            'totalFiles' => $user->files()->count(),
            'pendingFiles' => $user->files()->pending()->count(),
            'approvedFiles' => $user->files()->approved()->count(),
            'rejectedFiles' => $user->files()->rejected()->count(),
        ];

        // Get recent files
        $recentFiles = $user->files()
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recentFiles' => $recentFiles,
        ]);
    }
}
