import BexLayout from '@/Layouts/BexLayout';
import { PageProps, User } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Settings, Shield, User as UserIcon, LogOut, KeyRound } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";

export default function Edit({
    mustVerifyEmail,
    status,
    activeLicense,
}: PageProps<{ mustVerifyEmail: boolean; status?: string; activeLicense?: any }>) {
    const user = usePage().props.auth.user as User;

    return (
        <BexLayout
            user={user}
            header={
                <div className="flex items-center gap-3">
                    <div className="bg-bex-primary/10 p-2 rounded-lg">
                        <Settings className="h-6 w-6 text-bex-primary" />
                    </div>
                    <h2 className="text-2xl font-bold leading-tight text-gray-900 tracking-tight">
                        Configuración de Cuenta
                    </h2>
                </div>
            }
        >
            <Head title="Configuración" />

            <div className="py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mx-auto max-w-5xl space-y-8">
                    
                    {/* Header Profile Summary */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative overflow-hidden flex flex-col md:flex-row items-center gap-6">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-bex-primary/10 to-orange-400/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
                        
                        <Avatar className="h-24 w-24 border-4 border-white shadow-lg relative z-10">
                            {user.profile_photo_path ? (
                                <AvatarImage src={`/storage/${user.profile_photo_path}`} alt={user.name} />
                            ) : null}
                            <AvatarFallback className="bg-orange-100 text-bex-primary text-2xl font-bold">
                                {user.name.charAt(0)}{user.last_name?.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        
                        <div className="relative z-10 text-center md:text-left">
                            <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                                {user.name} {user.last_name}
                            </h3>
                            <p className="text-gray-500 font-medium mt-1">{user.email}</p>
                            <div className="mt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider">
                                    Rol: {user.type === 'INTERNAL' ? 'Empleado Interno' : user.type === 'EXTERNAL' ? 'Aliado Externo' : 'Estudiante'}
                                </div>
                                {user.type !== 'INTERNAL' && (
                                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${activeLicense ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        <KeyRound className="h-3 w-3" />
                                        {activeLicense 
                                            ? `Licencia Activa hasta: ${new Date(activeLicense.end_date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}` 
                                            : 'Sin Licencia Activa'}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Interactive Tabs Section */}
                    <Tabs defaultValue="profile" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 max-w-md mb-8 bg-gray-100/50 p-1 rounded-xl">
                            <TabsTrigger 
                                value="profile"
                                className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-bex-primary data-[state=active]:shadow-sm font-semibold py-2.5"
                            >
                                <UserIcon className="w-4 h-4 mr-2" />
                                Información Personal
                            </TabsTrigger>
                            <TabsTrigger 
                                value="security"
                                className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-green-600 data-[state=active]:shadow-sm font-semibold py-2.5"
                            >
                                <KeyRound className="w-4 h-4 mr-2" />
                                Seguridad
                            </TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="profile" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                            <div className="bg-white shadow-sm border border-gray-100 sm:rounded-3xl overflow-hidden transition-all hover:shadow-md animate-in fade-in zoom-in-95 duration-300">
                                <div className="border-b border-gray-100 bg-gray-50/80 px-8 py-5 flex items-center gap-3">
                                    <UserIcon className="h-5 w-5 text-bex-primary" />
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">Información Personal</h3>
                                        <p className="text-sm text-gray-500">Actualiza tu información de perfil y correo electrónico.</p>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <UpdateProfileInformationForm
                                        mustVerifyEmail={mustVerifyEmail}
                                        status={status}
                                        className="max-w-xl"
                                    />
                                </div>
                            </div>
                        </TabsContent>
                        
                        <TabsContent value="security" className="mt-0 focus-visible:outline-none focus-visible:ring-0">
                            <div className="bg-white shadow-sm border border-gray-100 sm:rounded-3xl overflow-hidden transition-all hover:shadow-md animate-in fade-in zoom-in-95 duration-300">
                                <div className="border-b border-gray-100 bg-gray-50/80 px-8 py-5 flex items-center gap-3">
                                    <Shield className="h-5 w-5 text-green-600" />
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">Seguridad de la Cuenta</h3>
                                        <p className="text-sm text-gray-500">Asegúrate de usar una contraseña larga y aleatoria para mantener tu cuenta segura.</p>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <UpdatePasswordForm className="max-w-xl" />
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>

                </div>
            </div>
        </BexLayout>
    );
}
