import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent } from '@/Components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";
import { PlusCircle, Edit, Trash, Shield, CheckCircle2, XCircle, Search, Users, ShieldCheck, Mail, Lock, UserCog, RefreshCw, MoreVertical } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/Components/ui/dialog";
import axios from 'axios';

export default function Index({ auth, users, roles, companies = [] }: PageProps<{ users: any[], roles: any[], companies?: any[] }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');
    
    const [isAttemptsModalOpen, setIsAttemptsModalOpen] = useState(false);
    const [activeUserForAttempts, setActiveUserForAttempts] = useState<any>(null);
    const [exhaustedQuizzes, setExhaustedQuizzes] = useState<any[]>([]);
    const [isLoadingAttempts, setIsLoadingAttempts] = useState(false);

    const roleLabels: Record<string, string> = {
        'SUPER_ADMIN': 'Super Administrador',
        'CONTENT_ADMIN': 'Gestor de Contenido',
        'INSTRUCTOR': 'Instructor / Creador',
        'INTERNAL_USER': 'Estudiante (Empleado BEX)',
        'ALLY_USER': 'Estudiante (Aliado Externo)'
    };

    const { data, setData, post, put, processing, reset, errors, clearErrors } = useForm({
        name: '',
        last_name: '',
        email: '',
        password: '',
        role: '',
        user_type: 'INTERNAL',
        company_id: '',
        status: true,
    });

    const openCreateModal = () => {
        setEditingUser(null);
        clearErrors();
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (user: any) => {
        setEditingUser(user);
        clearErrors();
        setData({
            name: user.name,
            last_name: user.last_name,
            email: user.email,
            password: '', 
            role: user.roles[0]?.name || '',
            user_type: user.type,
            company_id: user.company_id ? user.company_id.toString() : '',
            status: Boolean(user.status),
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingUser) {
            put(route('admin.users.update', editingUser.id), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                }
            });
        } else {
            post(route('admin.users.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                }
            });
        }
    };

    const toggleStatus = (user: any) => {
        router.put(route('admin.users.update', user.id), {
            name: user.name,
            last_name: user.last_name,
            email: user.email,
            role: user.roles[0]?.name,
            user_type: user.type, 
            company_id: user.company_id,
            status: !user.status
        }, { preserveScroll: true });
    };

    const deleteUser = (user: any) => {
        if (confirm(`¿Estás seguro de eliminar a ${user.name}? Esta acción no se puede deshacer.`)) {
            router.delete(route('admin.users.destroy', user.id));
        }
    };

    const openAttemptsModal = async (user: any) => {
        setActiveUserForAttempts(user);
        setIsAttemptsModalOpen(true);
        setIsLoadingAttempts(true);
        try {
            const res = await axios.get(route('admin.users.exhausted-quizzes', user.id));
            setExhaustedQuizzes(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoadingAttempts(false);
        }
    };

    const resetQuiz = (quizId: number) => {
        if (!activeUserForAttempts) return;
        router.post(route('admin.users.reset-quiz', { user: activeUserForAttempts.id, quiz: quizId }), {}, {
            preserveScroll: true,
            onSuccess: () => {
                setExhaustedQuizzes(prev => prev.filter(q => q.id !== quizId));
            }
        });
    };

    const filteredUsers = users.filter(u => 
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <BexLayout user={auth.user}>
            <Head title="Gestión de Usuarios" />

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-bex-primary to-blue-800 p-6 sm:p-8 rounded-2xl shadow-lg text-white">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
                            <Users className="h-6 w-6 sm:h-8 sm:w-8 text-blue-200" />
                            Directorio de Personal
                        </h1>
                        <p className="text-blue-100 max-w-xl text-sm sm:text-base">
                            Administra los accesos, roles y permisos de los empleados y aliados en BEX Academy. 
                            Protege la plataforma gestionando quién puede ver o crear contenido.
                        </p>
                    </div>
                    <Button 
                        onClick={openCreateModal} 
                        size="lg"
                        className="bg-white text-bex-primary hover:bg-gray-100 shadow-xl transition-all hover:scale-105 active:scale-95 border-none font-semibold w-full sm:w-auto"
                    >
                        <PlusCircle className="mr-2 h-5 w-5" /> Registrar Usuario
                    </Button>
                </div>

                {/* Filters and List Card */}
                <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-white/80 backdrop-blur-xl">
                    <div className="p-4 border-b bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="relative w-full sm:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input 
                                placeholder="Buscar por nombre o correo..." 
                                className="pl-10 bg-white border-gray-200 focus:ring-bex-primary focus:border-bex-primary rounded-full transition-shadow hover:shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 w-full sm:w-auto justify-end">
                            <Badge variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200">
                                {users.length} Registrados
                            </Badge>
                        </div>
                    </div>

                    {/* Mobile View (Cards) */}
                    <div className="block md:hidden p-4 space-y-4 bg-gray-50/30">
                        {filteredUsers.map((u) => (
                            <div key={u.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm relative flex flex-col gap-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gradient-to-br from-bex-primary to-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
                                            {u.name.charAt(0)}{u.last_name?.charAt(0)}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="font-semibold text-gray-900 truncate">{u.name} {u.last_name}</div>
                                            <div className="text-gray-500 text-xs flex items-center gap-1 mt-0.5 truncate">
                                                <Mail className="h-3 w-3 flex-shrink-0" /> {u.email}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Tipo</div>
                                        <Badge variant={u.type === 'INTERNAL' ? 'default' : 'secondary'} className={`text-[10px] px-1.5 py-0 ${u.type === 'INTERNAL' ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200' : ''}`}>
                                            {u.type === 'INTERNAL' ? 'Interno' : 'Aliado'}
                                        </Badge>
                                    </div>
                                    <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Rol</div>
                                        <div className="flex items-center gap-1">
                                            <ShieldCheck className={`h-3 w-3 ${u.roles[0]?.name === 'SUPER_ADMIN' ? 'text-purple-500' : 'text-blue-500'}`} />
                                            <span className={`font-medium truncate ${u.roles[0]?.name === 'SUPER_ADMIN' ? 'text-purple-700' : 'text-gray-700'}`}>
                                                {u.roles[0] ? roleLabels[u.roles[0].name] || u.roles[0].name : 'Sin Rol'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                    <button 
                                        onClick={() => toggleStatus(u)} 
                                        className="focus:outline-none transition-transform active:scale-95" 
                                    >
                                        {u.status ? (
                                            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-green-50 text-green-600 border border-green-200 font-medium text-xs">
                                                <CheckCircle2 className="h-3.5 w-3.5" /> Activo
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-red-50 text-red-600 border border-red-200 font-medium text-xs">
                                                <XCircle className="h-3.5 w-3.5" /> Bloqueado
                                            </div>
                                        )}
                                    </button>

                                    <div className="flex items-center gap-1">
                                        <button onClick={() => openAttemptsModal(u)} className="p-1.5 text-gray-500 hover:text-orange-500 rounded bg-gray-50 border border-gray-200" title="Intentos">
                                            <RefreshCw className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => openEditModal(u)} className="p-1.5 text-gray-500 hover:text-bex-primary rounded bg-gray-50 border border-gray-200" title="Editar">
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => deleteUser(u)} className="p-1.5 text-gray-500 hover:text-bex-danger rounded bg-gray-50 border border-gray-200" disabled={u.id === auth.user.id} title="Eliminar">
                                            <Trash className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {filteredUsers.length === 0 && (
                            <div className="p-8 text-center bg-white rounded-xl border border-gray-200">
                                <UserCog className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                                <p className="text-gray-900 font-medium">No se encontraron usuarios</p>
                                <p className="text-gray-500 text-sm mt-1">Intenta con otro término de búsqueda.</p>
                            </div>
                        )}
                    </div>

                    {/* Desktop View (Table) */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 border-b uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Colaborador</th>
                                    <th className="px-6 py-4 font-semibold">Tipo</th>
                                    <th className="px-6 py-4 font-semibold">Rol del Sistema</th>
                                    <th className="px-6 py-4 font-semibold text-center">Acceso</th>
                                    <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredUsers.map((u) => (
                                    <tr key={u.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-bex-primary to-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
                                                    {u.name.charAt(0)}{u.last_name?.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900">{u.name} {u.last_name}</div>
                                                    <div className="text-gray-500 text-xs flex items-center gap-1 mt-0.5">
                                                        <Mail className="h-3 w-3" /> {u.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant={u.type === 'INTERNAL' ? 'default' : 'secondary'} className={u.type === 'INTERNAL' ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-indigo-200' : ''}>
                                                {u.type === 'INTERNAL' ? 'Interno' : 'Aliado'}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <ShieldCheck className={`h-4 w-4 ${u.roles[0]?.name === 'SUPER_ADMIN' ? 'text-purple-500' : 'text-blue-500'}`} />
                                                <span className={`font-medium ${u.roles[0]?.name === 'SUPER_ADMIN' ? 'text-purple-700 bg-purple-50 px-2 py-0.5 rounded text-xs' : 'text-gray-700'}`}>
                                                    {u.roles[0] ? (roleLabels[u.roles[0].name] || u.roles[0].name) : 'Sin Rol'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <button 
                                                onClick={() => toggleStatus(u)} 
                                                className="focus:outline-none transition-transform hover:scale-110 active:scale-95" 
                                                title={u.status ? 'Bloquear cuenta' : 'Habilitar cuenta'}
                                            >
                                                {u.status ? (
                                                    <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 border border-green-200 font-medium text-xs">
                                                        <CheckCircle2 className="h-4 w-4" /> Activo
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 border border-red-200 font-medium text-xs">
                                                        <XCircle className="h-4 w-4" /> Bloqueado
                                                    </div>
                                                )}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => openAttemptsModal(u)} className="p-2 text-gray-500 hover:text-orange-500 rounded-full hover:bg-orange-50 transition-colors shadow-sm bg-white border" title="Gestionar Intentos Bloqueados">
                                                    <RefreshCw className="h-4 w-4" />
                                                </button>
                                                <button onClick={() => openEditModal(u)} className="p-2 text-gray-500 hover:text-bex-primary rounded-full hover:bg-blue-50 transition-colors shadow-sm bg-white border" title="Editar Usuario">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button onClick={() => deleteUser(u)} className="p-2 text-gray-500 hover:text-bex-danger rounded-full hover:bg-red-50 transition-colors shadow-sm bg-white border" disabled={u.id === auth.user.id} title="Eliminar Usuario">
                                                    <Trash className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredUsers.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-16 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <UserCog className="h-16 w-16 mb-4 opacity-20" />
                                                <p className="text-lg font-medium text-gray-600">No se encontraron usuarios</p>
                                                <p className="text-sm">Intenta con otro término de búsqueda o crea un nuevo usuario.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-[550px] p-0 border-0 shadow-2xl rounded-2xl w-[95vw] md:w-full max-h-[90vh] overflow-y-auto">
                    <div className="bg-gradient-to-r from-bex-primary to-blue-700 p-6 text-white sticky top-0 z-10">
                        <DialogTitle className="text-xl font-bold flex items-center gap-2">
                            {editingUser ? <Edit className="h-5 w-5"/> : <PlusCircle className="h-5 w-5"/>}
                            {editingUser ? 'Actualizar Expediente' : 'Registrar Nuevo Miembro'}
                        </DialogTitle>
                        <DialogDescription className="text-blue-100 mt-2 text-sm">
                            {editingUser ? 'Modifica los datos personales o el nivel de acceso.' : 'Completa el formulario para darle acceso.'}
                        </DialogDescription>
                    </div>
                    
                    <form onSubmit={submit} className="p-6 space-y-5 bg-white">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Nombre</label>
                                <Input value={data.name} onChange={e => setData('name', e.target.value)} required className="focus-visible:ring-bex-primary" />
                                {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Apellido</label>
                                <Input value={data.last_name} onChange={e => setData('last_name', e.target.value)} required className="focus-visible:ring-bex-primary" />
                                {errors.last_name && <p className="text-red-500 text-xs">{errors.last_name}</p>}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Mail className="h-4 w-4 text-gray-400" /> Correo Electrónico
                            </label>
                            <Input type="email" value={data.email} onChange={e => setData('email', e.target.value)} required className="focus-visible:ring-bex-primary" />
                            {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700 flex items-center justify-between">
                                <span className="flex items-center gap-2"><Lock className="h-4 w-4 text-gray-400" /> Contraseña</span>
                                {editingUser && <span className="text-[10px] font-normal text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">Opcional</span>}
                            </label>
                            <Input 
                                type="password" 
                                value={data.password} 
                                onChange={e => setData('password', e.target.value)} 
                                required={!editingUser} 
                                placeholder={editingUser ? "••••••••" : "Crea una contraseña"}
                                className="focus-visible:ring-bex-primary"
                            />
                            {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Nivel de Acceso (Rol)</label>
                                <Select value={data.role} onValueChange={v => setData('role', v)} required>
                                    <SelectTrigger className="focus:ring-bex-primary">
                                        <SelectValue placeholder="Selecciona" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map(r => (
                                            <SelectItem key={r.id} value={r.name}>{roleLabels[r.name] || r.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.role && <p className="text-red-500 text-xs">{errors.role}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Tipo</label>
                                <Select value={data.user_type} onValueChange={v => {
                                    setData('user_type', v);
                                    if (v === 'INTERNAL') setData('company_id', '');
                                }} required>
                                    <SelectTrigger className="focus:ring-bex-primary">
                                        <SelectValue placeholder="Selecciona" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="INTERNAL">Interno</SelectItem>
                                        <SelectItem value="EXTERNAL">Externo / Aliado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {data.user_type === 'EXTERNAL' && (
                            <div className="space-y-1.5 pt-2 animate-in fade-in slide-in-from-top-2">
                                <label className="text-sm font-semibold text-gray-700">Empresa Cliente *</label>
                                <Select value={data.company_id} onValueChange={v => setData('company_id', v)} required>
                                    <SelectTrigger className="focus:ring-bex-primary">
                                        <SelectValue placeholder="Selecciona la empresa" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {companies.map(c => (
                                            <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.company_id && <p className="text-red-500 text-xs">{errors.company_id}</p>}
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t mt-6">
                            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="w-full sm:w-auto">Cancelar</Button>
                            <Button type="submit" disabled={processing} className="w-full sm:w-auto bg-bex-primary hover:bg-blue-800 shadow-md">
                                {editingUser ? 'Guardar Cambios' : 'Registrar'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={isAttemptsModalOpen} onOpenChange={setIsAttemptsModalOpen}>
                <DialogContent className="sm:max-w-[550px] p-0 border-0 shadow-2xl rounded-2xl w-[95vw] md:w-full max-h-[90vh] overflow-y-auto">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-700 p-6 text-white sticky top-0 z-10">
                        <DialogTitle className="text-xl font-bold flex items-center gap-2">
                            <RefreshCw className="h-5 w-5"/> Intentos Bloqueados
                        </DialogTitle>
                        <DialogDescription className="text-orange-100 mt-2 text-sm">
                            {activeUserForAttempts && `Gestiona los exámenes para ${activeUserForAttempts.name}`}
                        </DialogDescription>
                    </div>
                    
                    <div className="p-4 sm:p-6 bg-white min-h-[150px]">
                        {isLoadingAttempts ? (
                            <div className="flex justify-center py-8">
                                <RefreshCw className="h-8 w-8 animate-spin text-orange-500" />
                            </div>
                        ) : exhaustedQuizzes.length > 0 ? (
                            <div className="space-y-4">
                                {exhaustedQuizzes.map(quiz => (
                                    <div key={quiz.id} className="border border-orange-200 bg-orange-50/50 p-3 sm:p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <h4 className="font-bold text-gray-900 text-sm sm:text-base">{quiz.title}</h4>
                                            <p className="text-xs sm:text-sm text-gray-500 flex items-center gap-1 mt-1">
                                                <XCircle className="h-3.5 w-3.5 text-red-500" /> {quiz.failed_attempts} intentos fallidos
                                            </p>
                                        </div>
                                        <Button 
                                            size="sm"
                                            onClick={() => resetQuiz(quiz.id)}
                                            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white shadow-sm"
                                        >
                                            Desbloquear
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                                <h3 className="text-lg font-medium text-gray-900">Sin bloqueos</h3>
                                <p className="text-gray-500 mt-1 text-sm">No hay exámenes bloqueados en este momento.</p>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end gap-3 p-4 border-t bg-gray-50">
                        <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => setIsAttemptsModalOpen(false)}>Cerrar</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </BexLayout>
    );
}
