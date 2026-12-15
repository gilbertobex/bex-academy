import { useState, PropsWithChildren, ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import { User } from '@/types';
import { 
  BookOpen, 
  Settings, 
  Menu, 
  LogOut, 
  User as UserIcon,
  LayoutDashboard,
  X
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

const SidebarContent = ({ user, onClick }: { user: User, onClick?: () => void }) => (
    <div className="py-6 px-4 space-y-1">
        <Link onClick={onClick} href={route('dashboard')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('dashboard') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
        </Link>
        
        <div className="pt-8 pb-2">
            <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Aprendizaje</p>
        </div>

        <Link onClick={onClick} href={route('catalog.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('catalog.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
            <BookOpen className="h-5 w-5" />
            Catálogo de Rutas
        </Link>
        <Link onClick={onClick} href={route('wikibex.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('wikibex.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-library"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>
            WikiBEX
        </Link>
        <Link onClick={onClick} href={route('student.certifications.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('student.certifications.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
            Logros y Certificaciones
        </Link>

        {user.isAdmin && (
            <>
                <div className="pt-8 pb-2">
                    <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Administración</p>
                </div>
                <Link onClick={onClick} href={route('admin.learning-paths.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('admin.learning-paths.*') || route().current('admin.courses.*') || route().current('admin.modules.*') || route().current('admin.lessons.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
                    <BookOpen className="h-5 w-5" />
                    Rutas y Cursos
                </Link>
                <Link onClick={onClick} href={route('admin.users.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('admin.users.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
                    <UserIcon className="h-5 w-5" />
                    Usuarios BEX
                </Link>
                <Link onClick={onClick} href={route('admin.companies.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('admin.companies.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building-2"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>
                    Empresas y Licencias
                </Link>
                <Link onClick={onClick} href={route('admin.wikibex.publications.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('admin.wikibex.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bookmark-plus"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="12" x2="12" y1="7" y2="13"/><line x1="15" x2="9" y1="10" y2="10"/></svg>
                    Gestión WikiBEX
                </Link>
                <Link onClick={onClick} href={route('admin.api-keys.index')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('admin.api-keys.*') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-2"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
                    Integraciones API
                </Link>
            </>
        )}

        <div className="pt-8 pb-2">
            <p className="px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Mi Cuenta</p>
        </div>
        <Link onClick={onClick} href={route('profile.edit')} className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${route().current('profile.edit') ? 'bg-bex-primary text-white shadow-md' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}>
            <Settings className="h-5 w-5" />
            Configuración
        </Link>
        
        {/* Mobile LogOut within Drawer */}
        <div className="lg:hidden mt-8 border-t border-gray-800 pt-4">
             <Link onClick={onClick} href={route('logout')} method="post" as="button" className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-all`}>
                <LogOut className="h-5 w-5" />
                Cerrar Sesión
            </Link>
        </div>
    </div>
);

export default function BexLayout({ 
  user, 
  header, 
  children 
}: PropsWithChildren<{ user: User, header?: ReactNode }>) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col">
            {/* Top Navigation */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center gap-3">
                            {/* Hamburger - Moved to the left for better UX on mobile */}
                            <button
                                onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none lg:hidden"
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                            <Link href="/" className="flex items-center gap-2">
                                <div className="font-extrabold text-xl sm:text-2xl tracking-tighter flex items-center">
                                    <span className="text-bex-primary">BEX</span>
                                    <span className="text-gray-900 ml-1">ACADEMY</span>
                                </div>
                            </Link>
                        </div>
                        
                        <div className="flex items-center">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-2 sm:gap-3 hover:bg-gray-50 p-1.5 rounded-full transition-colors focus:outline-none max-w-[150px] sm:max-w-xs">
                                        <Avatar className="h-8 w-8 sm:h-9 sm:w-9 border border-gray-200 flex-shrink-0">
                                            {user.profile_photo_path ? (
                                                <AvatarImage src={`/storage/${user.profile_photo_path}`} alt={user.name} />
                                            ) : null}
                                            <AvatarFallback className="bg-bex-primary/10 text-bex-primary font-bold text-xs sm:text-sm">
                                                {user.name.charAt(0)}{user.last_name?.charAt(0) || ''}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="hidden sm:flex flex-col text-left mr-2 truncate">
                                            <span className="text-sm font-bold text-gray-900 leading-none truncate">{user.name}</span>
                                            <span className="text-xs font-medium text-gray-500 mt-1 truncate">{user.type === 'INTERNAL' ? 'Staff BEX' : 'Estudiante'}</span>
                                        </div>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56 mt-1">
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none truncate">{user.name} {user.last_name}</p>
                                            <p className="text-xs leading-none text-gray-500 truncate">{user.email}</p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href={route('profile.edit')} className="cursor-pointer w-full flex items-center">
                                            <Settings className="mr-2 h-4 w-4 text-gray-500" />
                                            Configuración
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={route('logout')} method="post" as="button" className="cursor-pointer w-full flex items-center text-red-600 focus:text-red-600 focus:bg-red-50">
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Cerrar Sesión
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Drawer */}
            {showingNavigationDropdown && (
                <div className="fixed inset-0 z-[60] lg:hidden">
                    {/* Backdrop */}
                    <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm transition-opacity" onClick={() => setShowingNavigationDropdown(false)}></div>
                    {/* Drawer */}
                    <div className="fixed inset-y-0 left-0 w-72 max-w-[80vw] bg-bex-secondary shadow-xl overflow-y-auto transform transition-transform">
                        <div className="flex items-center justify-between p-4 border-b border-gray-800">
                            <span className="text-white font-bold tracking-widest text-lg">MENÚ</span>
                            <button onClick={() => setShowingNavigationDropdown(false)} className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-lg">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <SidebarContent user={user} onClick={() => setShowingNavigationDropdown(false)} />
                    </div>
                </div>
            )}

            <div className="flex flex-1 min-h-[calc(100vh-4rem)] relative">
                {/* Desktop Sidebar Navigation */}
                <aside className="w-64 bg-bex-secondary border-r border-gray-800 hidden lg:block flex-shrink-0 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
                    <SidebarContent user={user} />
                </aside>

                {/* Page Content */}
                <main className="flex-1 bg-gray-50/50 dark:bg-black/50 min-w-0">
                    {header && (
                        <header className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-zinc-800">
                            <div className="max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
                                {header}
                            </div>
                        </header>
                    )}
                    <div className="p-4 sm:p-6 w-full">
                        <div className="max-w-7xl mx-auto w-full">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
