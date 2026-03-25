<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

/**
 * Permission Seeder
 * 
 * Creates default permissions for file management operations.
 */
class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // File upload permission
        Permission::firstOrCreate([
            'name' => 'file upload',
            'guard_name' => 'web',
        ]);

        // File download permission
        Permission::firstOrCreate([
            'name' => 'file download',
            'guard_name' => 'web',
        ]);

        // File delete permission
        Permission::firstOrCreate([
            'name' => 'file delete',
            'guard_name' => 'web',
        ]);

        // File moderate permission (admin only)
        Permission::firstOrCreate([
            'name' => 'file moderate',
            'guard_name' => 'web',
        ]);

        // User management permission
        Permission::firstOrCreate([
            'name' => 'user manage',
            'guard_name' => 'web',
        ]);
    }
}
