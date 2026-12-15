import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs";
import { Building2, ArrowLeft, PlusCircle, Users, Mail, Phone, Calendar, Key, AlertCircle, Search, Edit, Trash2, Award } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/Components/ui/dialog";
import { Input } from '@/Components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";
import { Switch } from '@/Components/ui/switch';
import { Label } from '@/Components/ui/label';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function Show({ auth, company, courses, learningPaths, roles }: PageProps<{ company: any, courses: any[], learningPaths: any[], roles: any[] }>) {
    const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
    
    // User Modal State
    const [isUserModalOpen, setIsUserModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<any>(null);

    const licenseForm = useForm({
        name: '',
        type: 'TRIAL',
        start_date: '',
        end_date: '',
        status: 'ACTIVE',
        observations: '',
        course_ids: [] as number[],
        learning_path_ids: [] as number[],
    });

    const userForm = useForm({
        name: '',
        last_name: '',
        email: '',
        password: '',
        role: 'EXTERNAL_USER',
        user_type: 'EXTERNAL',
        company_id: company.id,
        status: true,
    });

    const openLicenseModal = () => {
        licenseForm.clearErrors();
        licenseForm.reset();
        setIsLicenseModalOpen(true);
    };

    const submitLicense = (e: React.FormEvent) => {
        e.preventDefault();
        licenseForm.post(route('admin.companies.licenses.store', company.id), {
            onSuccess: () => {
                setIsLicenseModalOpen(false);
                licenseForm.reset();
            }
        });
    };

    const toggleCourseSelection = (id: number) => {
        const newIds = licenseForm.data.course_ids.includes(id) 
            ? licenseForm.data.course_ids.filter(cId => cId !== id) 
            : [...licenseForm.data.course_ids, id];
        licenseForm.setData('course_ids', newIds);
    };

    const togglePathSelection = (id: number) => {
        const newIds = licenseForm.data.learning_path_ids.includes(id) 
            ? licenseForm.data.learning_path_ids.filter(pId => pId !== id) 
            : [...licenseForm.data.learning_path_ids, id];
        licenseForm.setData('learning_path_ids', newIds);
    };

    // User Management Functions
    const openUserModal = (user: any = null) => {
        userForm.clearErrors();
        if (user) {
            setEditingUser(user);
            userForm.setData({
                name: user.name,
                last_name: user.last_name || '',
                email: user.email,
                password: '',
                role: user.roles?.[0]?.name || 'EXTERNAL_USER',
                user_type: 'EXTERNAL',
                company_id: company.id,
                status: user.status === 1 || user.status === true
            });
        } else {
            setEditingUser(null);
            userForm.reset();
            userForm.setData('company_id', company.id);
            userForm.setData('user_type', 'EXTERNAL');
            userForm.setData('status', true);
            userForm.setData('role', 'EXTERNAL_USER');
        }
        setIsUserModalOpen(true);
    };

    const submitUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingUser) {
            userForm.put(route('admin.users.update', editingUser.id), {
                onSuccess: () => {
                    setIsUserModalOpen(false);
                    userForm.reset();
                }
            });
        } else {
            userForm.post(route('admin.users.store'), {
                onSuccess: () => {
                    setIsUserModalOpen(false);
                    userForm.reset();
                }
            });
        }
    };

    const deleteUser = (id: number) => {
        if (confirm('¿Estás seguro de que deseas eliminar este colaborador permanentemente?')) {
            router.delete(route('admin.users.destroy', id));
        }
    };

    const activeLicenses = company.licenses?.filter((l: any) => l.status === 'ACTIVE' || l.status === 'EXPIRING');
    const hasActiveLicense = activeLicenses && activeLicenses.length > 0;

    return (
        <BexLayout user={auth.user}>
            <Head title={`Empresa: ${company.name}`} />

            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Back Link */}
                <div>
                    <Link href={route('admin.companies.index')} className="text-gray-500 hover:text-bex-primary flex items-center gap-1 text-sm font-medium transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Volver al directorio
                    </Link>
                </div>

                {/* Header Profile */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
                    <div className="h-32 bg-gradient-to-r from-bex-primary/90 to-blue-800/90 absolute top-0 w-full z-0"></div>
                    <div className="relative z-10 px-4 sm:px-8 pt-16 pb-8 flex flex-col md:flex-row gap-6 items-start md:items-end">
                        <div className="h-24 w-24 sm:h-32 sm:w-32 bg-white rounded-2xl shadow-lg border-4 border-white flex flex-col items-center justify-center text-bex-primary flex-shrink-0">
                            <Building2 className="h-10 w-10 sm:h-12 sm:w-12" />
                            {company.internal_code && <span className="text-[10px] sm:text-xs font-mono font-bold mt-2 text-gray-400">{company.internal_code}</span>}
                        </div>
                        <div className="flex-grow w-full">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{company.name}</h1>
                                        <Badge className={company.status === 'ACTIVE' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-red-50 text-red-700 border-red-200'}>
                                            {company.status === 'ACTIVE' ? 'Activa' : 'Inactiva'}
                                        </Badge>
                                    </div>
                                    <div className="text-gray-500 mt-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2 text-sm font-medium">
                                        {company.tax_id && <span>NIT: {company.tax_id}</span>}
                                        {company.contact_email && <span className="flex items-center gap-1.5"><Mail className="h-4 w-4 text-gray-400 flex-shrink-0" /> {company.contact_email}</span>}
                                        {company.contact_phone && <span className="flex items-center gap-1.5"><Phone className="h-4 w-4 text-gray-400 flex-shrink-0" /> {company.contact_phone}</span>}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 w-full sm:w-auto mt-2 md:mt-0">
                                    <Button onClick={openLicenseModal} className="bg-bex-primary hover:bg-blue-800 shadow-md w-full sm:w-auto">
                                        <Key className="mr-2 h-4 w-4" /> Otorgar Licencia
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Section */}
                <Tabs defaultValue="licenses" className="w-full">
                    <TabsList className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 mb-6 h-12 flex w-full overflow-x-auto">
                        <TabsTrigger value="licenses" className="data-[state=active]:bg-bex-primary data-[state=active]:text-white rounded-lg px-4 sm:px-6 h-10 font-medium flex-1 sm:flex-none">
                            Licencias
                        </TabsTrigger>
                        <TabsTrigger value="users" className="data-[state=active]:bg-bex-primary data-[state=active]:text-white rounded-lg px-4 sm:px-6 h-10 font-medium flex-1 sm:flex-none">
                            Colaboradores ({company.users?.length || 0})
                        </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="licenses" className="space-y-6">
                        {!hasActiveLicense && (
                            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-start gap-4 shadow-sm">
                                <AlertCircle className="h-6 w-6 text-amber-500 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="text-amber-800 font-bold text-base sm:text-lg">Sin Licencia Activa</h3>
                                    <p className="text-amber-700/80 mt-1 text-sm sm:text-base">Los colaboradores de esta empresa no pueden acceder a ningún contenido actualmente porque no disponen de una licencia activa.</p>
                                    <Button onClick={openLicenseModal} variant="outline" className="mt-4 border-amber-300 text-amber-700 hover:bg-amber-100 font-semibold w-full sm:w-auto">
                                        Renovar o Crear Licencia
                                    </Button>
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-6">
                            {company.licenses?.map((license: any) => (
                                <Card key={license.id} className={`overflow-hidden shadow-sm border ${license.status === 'ACTIVE' || license.status === 'EXPIRING' ? 'border-bex-primary shadow-blue-100' : 'border-gray-200'}`}>
                                    <div className={`p-4 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 ${license.status === 'ACTIVE' ? 'bg-blue-50/50' : 'bg-gray-50'}`}>
                                        <div className="flex items-center gap-3 w-full sm:w-auto">
                                            <div className={`h-10 w-10 flex-shrink-0 rounded-full flex items-center justify-center font-bold ${license.status === 'ACTIVE' ? 'bg-bex-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                                                <Key className="h-5 w-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-lg text-gray-900 truncate">{license.name}</h3>
                                                <div className="text-xs font-mono text-gray-500 mt-0.5 truncate">Licencia tipo: {license.type}</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                                            <Badge className={
                                                license.status === 'ACTIVE' ? 'bg-green-100 text-green-700 hover:bg-green-200 border-none' :
                                                license.status === 'EXPIRING' ? 'bg-amber-100 text-amber-700 hover:bg-amber-200 border-none' :
                                                license.status === 'EXPIRED' ? 'bg-red-100 text-red-700 hover:bg-red-200 border-none' :
                                                'bg-gray-100 text-gray-600 hover:bg-gray-200 border-none'
                                            }>
                                                {license.status}
                                            </Badge>
                                            
                                            {(license.status === 'ACTIVE' || license.status === 'EXPIRING') && (
                                                <Button 
                                                    variant="outline" 
                                                    size="sm" 
                                                    className="h-7 text-xs border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                                                    onClick={() => {
                                                        if (confirm('¿Estás seguro de que deseas desactivar/cancelar esta licencia?')) {
                                                            router.put(route('admin.licenses.update', license.id), { status: 'CANCELLED' });
                                                        }
                                                    }}
                                                >
                                                    Desactivar
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                    <CardContent className="p-4 sm:p-6">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <div className="col-span-1 space-y-4">
                                                <div>
                                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Vigencia</h4>
                                                    <div className="flex flex-wrap items-center gap-2 text-gray-900 font-medium text-sm sm:text-base">
                                                        <Calendar className="h-4 w-4 text-gray-400 flex-shrink-0" />
                                                        <span>{format(new Date(license.start_date), 'dd MMM yyyy', { locale: es })}</span>
                                                        <span className="text-gray-400">→</span>
                                                        <span>{format(new Date(license.end_date), 'dd MMM yyyy', { locale: es })}</span>
                                                    </div>
                                                </div>
                                                {license.observations && (
                                                    <div>
                                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Observaciones</h4>
                                                        <p className="text-sm text-gray-600">{license.observations}</p>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="col-span-2 md:pl-6 md:border-l border-gray-100">
                                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Contenido Asignado a esta Licencia</h4>
                                                
                                                <div className="space-y-4">
                                                    {license.learning_paths?.length > 0 && (
                                                        <div>
                                                            <div className="text-sm font-semibold text-gray-700 mb-2">Rutas de Aprendizaje:</div>
                                                            <div className="flex flex-wrap gap-2">
                                                                {license.learning_paths.map((lp: any) => (
                                                                    <Badge key={lp.id} variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                                                                        {lp.title}
                                                                    </Badge>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    {license.courses?.length > 0 && (
                                                        <div>
                                                            <div className="text-sm font-semibold text-gray-700 mb-2">Cursos Individuales:</div>
                                                            <div className="flex flex-wrap gap-2">
                                                                {license.courses.map((course: any) => (
                                                                    <Badge key={course.id} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                                                        {course.title}
                                                                    </Badge>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {(!license.learning_paths?.length && !license.courses?.length) && (
                                                        <p className="text-sm text-gray-500 italic">No hay contenido asignado.</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                            
                            {(!company.licenses || company.licenses.length === 0) && (
                                <div className="text-center p-8 sm:p-12 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                                    <Key className="h-10 w-10 sm:h-12 sm:w-12 text-gray-300 mx-auto mb-3" />
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-700">No hay licencias registradas</h3>
                                    <p className="text-gray-500 mt-1 text-sm sm:text-base">Esta empresa no ha recibido licencias todavía.</p>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value="users">
                        <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-white/80 backdrop-blur-xl">
                            <div className="p-4 sm:p-5 border-b bg-gray-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <h3 className="font-bold text-gray-800 text-lg">Colaboradores Vinculados</h3>
                                    <p className="text-sm text-gray-500 mt-0.5">Administra los usuarios externos asociados a esta empresa.</p>
                                </div>
                                <Button onClick={() => openUserModal()} className="bg-bex-primary hover:bg-blue-800 shadow-md w-full sm:w-auto">
                                    <PlusCircle className="h-4 w-4 mr-2" /> Añadir Colaborador
                                </Button>
                            </div>

                            {/* Mobile View (Cards) */}
                            <div className="block md:hidden p-4 space-y-4 bg-gray-50/30">
                                {company.users?.map((u: any) => (
                                    <div key={u.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-4">
                                        <div className="flex items-start gap-3">
                                            <div className="h-10 w-10 flex-shrink-0 rounded-full bg-gradient-to-br from-bex-primary to-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
                                                {u.name.charAt(0)}{u.last_name?.charAt(0)}
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="font-semibold text-gray-900 truncate">{u.name} {u.last_name}</div>
                                                <div className="text-gray-500 text-xs flex items-center gap-1 mt-0.5 truncate">
                                                    <Mail className="h-3 w-3 flex-shrink-0" /> {u.email}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                                <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Rango / XP</div>
                                                <div className="flex items-center gap-1.5">
                                                    <Award className="h-3.5 w-3.5 text-orange-500 flex-shrink-0" />
                                                    <div className="truncate font-semibold text-gray-800">{u.rank_name}</div>
                                                </div>
                                                <div className="text-[10px] text-gray-500 font-mono mt-0.5">{u.points} XP</div>
                                            </div>
                                            <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                                <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Rol / Acceso</div>
                                                <Badge variant="outline" className="bg-white text-[10px] px-1.5 py-0 mb-1 block w-fit truncate">
                                                    {u.roles?.[0]?.name || 'Sin Rol'}
                                                </Badge>
                                                {u.status ? (
                                                    <Badge className="bg-green-50 text-green-600 border-green-200 text-[10px] px-1.5 py-0">Activo</Badge>
                                                ) : (
                                                    <Badge className="bg-red-50 text-red-600 border-red-200 text-[10px] px-1.5 py-0">Bloqueado</Badge>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                                            <Button variant="outline" size="sm" onClick={() => openUserModal(u)} className="h-8 text-blue-600 border-blue-200 hover:bg-blue-50 flex-1">
                                                <Edit className="h-3.5 w-3.5 mr-1.5" /> Editar
                                            </Button>
                                            <Button variant="outline" size="sm" onClick={() => deleteUser(u.id)} className="h-8 text-red-600 border-red-200 hover:bg-red-50 flex-1">
                                                <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Eliminar
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                                {(!company.users || company.users.length === 0) && (
                                    <div className="p-8 text-center bg-white rounded-xl border border-gray-200">
                                        <Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />
                                        <p className="text-gray-900 font-medium text-sm">No hay usuarios registrados</p>
                                    </div>
                                )}
                            </div>

                            {/* Desktop View (Table) */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-white text-gray-500 border-b uppercase text-xs tracking-wider">
                                        <tr>
                                            <th className="px-6 py-4 font-semibold">Usuario</th>
                                            <th className="px-6 py-4 font-semibold">Rango / XP</th>
                                            <th className="px-6 py-4 font-semibold">Rol BEX</th>
                                            <th className="px-6 py-4 font-semibold text-center">Acceso</th>
                                            <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {company.users?.map((u: any) => (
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
                                                    <div className="flex items-center gap-2">
                                                        <Award className="h-4 w-4 text-orange-500" />
                                                        <div>
                                                            <div className="font-semibold text-gray-800">{u.rank_name}</div>
                                                            <div className="text-xs text-gray-500 font-mono">{u.points} XP</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge variant="outline" className="bg-gray-50">
                                                        {u.roles?.[0]?.name || 'Sin Rol'}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {u.status ? (
                                                        <Badge className="bg-green-50 text-green-600 border-green-200">Activo</Badge>
                                                    ) : (
                                                        <Badge className="bg-red-50 text-red-600 border-red-200">Bloqueado</Badge>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Button variant="ghost" size="icon" onClick={() => openUserModal(u)} className="h-8 w-8 text-blue-600 hover:bg-blue-50 hover:text-blue-700">
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" onClick={() => deleteUser(u.id)} className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {(!company.users || company.users.length === 0) && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                    <Users className="h-8 w-8 mx-auto mb-2 opacity-20" />
                                                    No hay usuarios registrados para esta empresa.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>

            {/* Modal para Crear Licencia */}
            <Dialog open={isLicenseModalOpen} onOpenChange={setIsLicenseModalOpen}>
                <DialogContent className="sm:max-w-[700px] p-0 border-0 shadow-2xl rounded-2xl w-[95vw] md:w-full max-h-[90vh] flex flex-col">
                    <div className="bg-gradient-to-r from-bex-primary to-blue-700 p-6 text-white flex-shrink-0">
                        <DialogTitle className="text-xl font-bold flex items-center gap-2">
                            <Key className="h-5 w-5"/>
                            Otorgar Nueva Licencia
                        </DialogTitle>
                        <DialogDescription className="text-blue-100 mt-2">
                            Configura los permisos, fechas de vigencia y el contenido al que tendrá acceso la empresa.
                        </DialogDescription>
                    </div>
                    
                    <form onSubmit={submitLicense} className="p-6 bg-white flex flex-col gap-6 overflow-y-auto flex-1">
                        
                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 border-b pb-2">1. Detalles de la Licencia</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Nombre Descriptivo *</label>
                                    <Input value={licenseForm.data.name} onChange={e => licenseForm.setData('name', e.target.value)} required placeholder="Ej. Licencia Corporativa" />
                                    {licenseForm.errors.name && <p className="text-red-500 text-xs">{licenseForm.errors.name}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Tipo de Licencia</label>
                                    <Select value={licenseForm.data.type} onValueChange={v => licenseForm.setData('type', v)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona tipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="TRIAL">Prueba (Trial)</SelectItem>
                                            <SelectItem value="COMMERCIAL">Comercial</SelectItem>
                                            <SelectItem value="CORPORATE">Corporativa Ilimitada</SelectItem>
                                            <SelectItem value="FREE">Gratuita / Cortesía</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Fecha de Inicio *</label>
                                    <Input type="date" value={licenseForm.data.start_date} onChange={e => licenseForm.setData('start_date', e.target.value)} required />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Fecha de Vencimiento *</label>
                                    <Input type="date" value={licenseForm.data.end_date} onChange={e => licenseForm.setData('end_date', e.target.value)} required />
                                    {licenseForm.errors.end_date && <p className="text-red-500 text-xs">{licenseForm.errors.end_date}</p>}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 border-b pb-2 mt-4">2. Asignación de Contenido</h3>
                            
                            <div className="bg-gray-50 p-4 rounded-xl space-y-4">
                                <div>
                                    <label className="text-sm font-bold text-gray-700 mb-3 block">Rutas de Aprendizaje</label>
                                    <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-2">
                                        {learningPaths.map(path => (
                                            <label key={path.id} className="flex items-center gap-3 p-2 hover:bg-white rounded border border-transparent hover:border-gray-200 cursor-pointer transition-colors bg-white sm:bg-transparent shadow-sm sm:shadow-none">
                                                <input 
                                                    type="checkbox" 
                                                    checked={licenseForm.data.learning_path_ids.includes(path.id)}
                                                    onChange={() => togglePathSelection(path.id)}
                                                    className="rounded border-gray-300 text-bex-primary focus:ring-bex-primary h-4 w-4"
                                                />
                                                <span className="text-sm font-medium text-gray-700">{path.title}</span>
                                            </label>
                                        ))}
                                        {learningPaths.length === 0 && <span className="text-sm text-gray-500">No hay rutas publicadas.</span>}
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-gray-200">
                                    <label className="text-sm font-bold text-gray-700 mb-3 block mt-2">Cursos Individuales</label>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-2">
                                        {courses.map(course => (
                                            <label key={course.id} className="flex items-center gap-3 p-2 hover:bg-white rounded border border-transparent hover:border-gray-200 cursor-pointer transition-colors bg-white sm:bg-transparent shadow-sm sm:shadow-none">
                                                <input 
                                                    type="checkbox" 
                                                    checked={licenseForm.data.course_ids.includes(course.id)}
                                                    onChange={() => toggleCourseSelection(course.id)}
                                                    className="rounded border-gray-300 text-bex-primary focus:ring-bex-primary h-4 w-4"
                                                />
                                                <span className="text-sm font-medium text-gray-700 truncate">{course.title}</span>
                                            </label>
                                        ))}
                                        {courses.length === 0 && <span className="text-sm text-gray-500">No hay cursos publicados.</span>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t mt-auto flex-shrink-0">
                            <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => setIsLicenseModalOpen(false)}>Cancelar</Button>
                            <Button type="submit" disabled={licenseForm.processing} className="w-full sm:w-auto bg-bex-primary hover:bg-blue-800 shadow-md">
                                Crear y Otorgar Licencia
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Modal para Crear/Editar Colaborador */}
            <Dialog open={isUserModalOpen} onOpenChange={setIsUserModalOpen}>
                <DialogContent className="sm:max-w-[600px] p-0 border-0 shadow-2xl rounded-2xl w-[95vw] md:w-full max-h-[90vh] flex flex-col">
                    <div className="bg-gradient-to-r from-bex-primary to-blue-700 p-6 text-white flex-shrink-0">
                        <DialogTitle className="text-xl font-bold flex items-center gap-2">
                            <Users className="h-5 w-5"/>
                            {editingUser ? 'Editar Colaborador' : 'Añadir Nuevo Colaborador'}
                        </DialogTitle>
                        <DialogDescription className="text-blue-100 mt-2">
                            {editingUser ? 'Actualiza los datos y permisos de este colaborador.' : 'Registra un nuevo usuario externo y asígnale un rol.'}
                        </DialogDescription>
                    </div>
                    
                    <form onSubmit={submitUser} className="p-6 bg-white flex flex-col gap-5 overflow-y-auto flex-1">
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label>Nombre(s) *</Label>
                                <Input value={userForm.data.name} onChange={e => userForm.setData('name', e.target.value)} required />
                                {userForm.errors.name && <p className="text-red-500 text-xs">{userForm.errors.name}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <Label>Apellidos *</Label>
                                <Input value={userForm.data.last_name} onChange={e => userForm.setData('last_name', e.target.value)} required />
                                {userForm.errors.last_name && <p className="text-red-500 text-xs">{userForm.errors.last_name}</p>}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label>Correo Electrónico *</Label>
                            <Input type="email" value={userForm.data.email} onChange={e => userForm.setData('email', e.target.value)} required />
                            {userForm.errors.email && <p className="text-red-500 text-xs">{userForm.errors.email}</p>}
                        </div>

                        <div className="space-y-1.5">
                            <Label>{editingUser ? 'Nueva Contraseña (Opcional)' : 'Contraseña *'}</Label>
                            <Input type="password" value={userForm.data.password} onChange={e => userForm.setData('password', e.target.value)} required={!editingUser} />
                            {userForm.errors.password && <p className="text-red-500 text-xs">{userForm.errors.password}</p>}
                            {editingUser && <p className="text-xs text-gray-500">Déjalo en blanco si no deseas cambiar la contraseña actual.</p>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label>Rol BEX *</Label>
                                <Select value={userForm.data.role} onValueChange={v => userForm.setData('role', v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona un rol" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((r: any) => (
                                            <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {userForm.errors.role && <p className="text-red-500 text-xs">{userForm.errors.role}</p>}
                            </div>
                            <div className="space-y-1.5 flex flex-col justify-center pt-2 sm:pt-6">
                                <div className="flex items-center gap-3 p-3 sm:p-0 bg-gray-50 sm:bg-transparent rounded-lg border sm:border-transparent border-gray-200">
                                    <Switch 
                                        checked={userForm.data.status} 
                                        onCheckedChange={(checked) => userForm.setData('status', checked)} 
                                    />
                                    <span className={`text-sm font-semibold ${userForm.data.status ? 'text-green-600' : 'text-gray-500'}`}>
                                        {userForm.data.status ? 'Acceso Activo' : 'Cuenta Bloqueada'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 pt-4 border-t flex-shrink-0">
                            <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => setIsUserModalOpen(false)}>Cancelar</Button>
                            <Button type="submit" disabled={userForm.processing} className="w-full sm:w-auto bg-bex-primary hover:bg-blue-800 shadow-md">
                                {editingUser ? 'Guardar Cambios' : 'Crear Colaborador'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

        </BexLayout>
    );
}
