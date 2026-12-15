<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Roles
        $roleSuperAdmin = Role::create(['name' => 'SUPER_ADMIN']);
        $roleContentAdmin = Role::create(['name' => 'CONTENT_ADMIN']);
        $roleInstructor = Role::create(['name' => 'INSTRUCTOR']);
        $roleInternalUser = Role::create(['name' => 'INTERNAL_USER']);
        $roleAllyUser = Role::create(['name' => 'ALLY_USER']);

        // Permisos básicos
        Permission::create(['name' => 'access admin']);
        $roleSuperAdmin->givePermissionTo('access admin');

        // Usuario Super Admin
        $admin = User::create([
            'name' => 'Administrador',
            'last_name' => 'BEX',
            'username' => 'admin',
            'email' => 'admin@bexsoluciones.com',
            'password' => Hash::make('temporal123'),
            'type' => 'INTERNAL',
            'status' => true,
        ]);
        
        $admin->assignRole('SUPER_ADMIN');

        // Seeders Adicionales
        $this->call([
            OnboardingConsultorSeeder::class,
            OnboardingContentCourse1Seeder::class,
            OnboardingContentCourse2Seeder::class,
            OnboardingContentCourse3Seeder::class,
            OnboardingContentCourse4Seeder::class,
        ]);
    }
}
