import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, useForm, router, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent } from '@/Components/ui/card';
import { Building2, PlusCircle, Search, Edit, Trash, ChevronRight, Briefcase } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/Components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/ui/select";

export default function Index({ auth, companies }: PageProps<{ companies: any[] }>) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCompany, setEditingCompany] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { data, setData, post, put, processing, reset, errors, clearErrors } = useForm({
        name: '',
        tax_id: '',
        internal_code: '',
        status: 'ACTIVE',
        contact_email: '',
        contact_phone: '',
    });

    const openCreateModal = () => {
        setEditingCompany(null);
        clearErrors();
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (company: any) => {
        setEditingCompany(company);
        clearErrors();
        setData({
            name: company.name,
            tax_id: company.tax_id || '',
            internal_code: company.internal_code || '',
            status: company.status,
            contact_email: company.contact_email || '',
            contact_phone: company.contact_phone || '',
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (editingCompany) {
            put(route('admin.companies.update', editingCompany.id), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                }
            });
        } else {
            post(route('admin.companies.store'), {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                }
            });
        }
    };

    const deleteCompany = (company: any) => {
        if (confirm(`¿Estás seguro de eliminar la empresa ${company.name}? Esto bloqueará el acceso a todos sus usuarios.`)) {
            router.delete(route('admin.companies.destroy', company.id));
        }
    };

    const filteredCompanies = companies.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (c.tax_id && c.tax_id.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <BexLayout user={auth.user}>
            <Head title="Directorio de Empresas" />

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-bex-primary to-blue-800 p-6 sm:p-8 rounded-2xl shadow-lg text-white">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
                            <Building2 className="h-6 w-6 sm:h-8 sm:w-8 text-blue-200" />
                            Directorio de Empresas (Clientes)
                        </h1>
                        <p className="text-blue-100 max-w-xl text-sm sm:text-base">
                            Administra las empresas aliadas, su información corporativa, licencias y colaboradores externos.
                        </p>
                    </div>
                    <Button 
                        onClick={openCreateModal} 
                        size="lg"
                        className="bg-white text-bex-primary hover:bg-gray-100 shadow-xl transition-all hover:scale-105 active:scale-95 border-none font-semibold w-full sm:w-auto"
                    >
                        <PlusCircle className="mr-2 h-5 w-5" /> Registrar Empresa
                    </Button>
                </div>

                {/* Filters and List Card */}
                <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-white/80 backdrop-blur-xl">
                    <div className="p-4 border-b bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="relative w-full sm:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input 
                                placeholder="Buscar por nombre o NIT..." 
                                className="pl-10 bg-white border-gray-200 focus:ring-bex-primary focus:border-bex-primary rounded-full transition-shadow hover:shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 w-full sm:w-auto justify-end">
                            <Badge variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200">
                                {companies.length} Empresas
                            </Badge>
                        </div>
                    </div>

                    {/* Mobile View (Cards) */}
                    <div className="block md:hidden p-4 space-y-4 bg-gray-50/30">
                        {filteredCompanies.map((c) => (
                            <div key={c.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm relative flex flex-col gap-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border flex items-center justify-center text-gray-600 font-bold shadow-sm">
                                            <Building2 className="h-5 w-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <Link href={route('admin.companies.show', c.id)} className="font-semibold text-gray-900 hover:text-bex-primary hover:underline truncate block">
                                                {c.name}
                                            </Link>
                                            <div className="text-gray-500 text-xs mt-0.5 truncate">
                                                {c.contact_email || 'Sin correo de contacto'}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">NIT / ID</div>
                                        <div className="font-mono text-gray-600 truncate">{c.tax_id || '-'}</div>
                                    </div>
                                    <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Licencia / Usuarios</div>
                                        <div className="flex items-center gap-2">
                                            {c.licenses_count > 0 ? (
                                                <Badge className="bg-green-100 text-green-700 border-none shadow-none text-[10px] px-1.5 py-0">Sí ({c.licenses_count})</Badge>
                                            ) : (
                                                <Badge variant="secondary" className="bg-gray-100 text-gray-500 border-none shadow-none text-[10px] px-1.5 py-0">No</Badge>
                                            )}
                                            <Badge variant="outline" className="font-mono bg-white text-[10px] px-1.5 py-0">
                                                {c.users_count} usr
                                            </Badge>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                    <Badge className={`px-2 py-0.5 text-xs ${c.status === 'ACTIVE' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                                        {c.status === 'ACTIVE' ? 'Activa' : 'Inactiva'}
                                    </Badge>

                                    <div className="flex items-center gap-1">
                                        <Link href={route('admin.companies.show', c.id)} className="p-1.5 text-bex-primary hover:bg-blue-50 rounded bg-gray-50 border border-gray-200" title="Ver Detalles">
                                            <ChevronRight className="h-4 w-4" />
                                        </Link>
                                        <button onClick={() => openEditModal(c)} className="p-1.5 text-gray-500 hover:text-bex-primary rounded bg-gray-50 border border-gray-200" title="Editar">
                                            <Edit className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => deleteCompany(c)} className="p-1.5 text-gray-500 hover:text-bex-danger rounded bg-gray-50 border border-gray-200" title="Eliminar">
                                            <Trash className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {filteredCompanies.length === 0 && (
                            <div className="p-8 text-center bg-white rounded-xl border border-gray-200">
                                <Briefcase className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                                <p className="text-gray-900 font-medium">No se encontraron empresas</p>
                                <p className="text-gray-500 text-sm mt-1">Intenta con otro término de búsqueda.</p>
                            </div>
                        )}
                    </div>

                    {/* Desktop View (Table) */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 border-b uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Empresa</th>
                                    <th className="px-6 py-4 font-semibold">NIT / ID</th>
                                    <th className="px-6 py-4 font-semibold text-center">Licencia Activa</th>
                                    <th className="px-6 py-4 font-semibold text-center">Usuarios</th>
                                    <th className="px-6 py-4 font-semibold text-center">Estado</th>
                                    <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredCompanies.map((c) => (
                                    <tr key={c.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 border flex items-center justify-center text-gray-600 font-bold shadow-sm">
                                                    <Building2 className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <Link href={route('admin.companies.show', c.id)} className="font-semibold text-gray-900 hover:text-bex-primary hover:underline">
                                                        {c.name}
                                                    </Link>
                                                    <div className="text-gray-500 text-xs mt-0.5">
                                                        {c.contact_email || 'Sin correo de contacto'}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 font-mono text-xs">
                                            {c.tax_id || '-'}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {c.licenses_count > 0 ? (
                                                <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none shadow-none">Sí ({c.licenses_count})</Badge>
                                            ) : (
                                                <Badge variant="secondary" className="bg-gray-100 text-gray-500 border-none shadow-none">No</Badge>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <Badge variant="outline" className="font-mono bg-white">
                                                {c.users_count}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <Badge className={c.status === 'ACTIVE' ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200' : 'bg-red-50 text-red-700 hover:bg-red-100 border-red-200'}>
                                                {c.status === 'ACTIVE' ? 'Activa' : 'Inactiva'}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link href={route('admin.companies.show', c.id)} className="p-2 text-bex-primary hover:bg-blue-50 rounded-full transition-colors shadow-sm bg-white border">
                                                    <ChevronRight className="h-4 w-4" />
                                                </Link>
                                                <button onClick={() => openEditModal(c)} className="p-2 text-gray-500 hover:text-bex-primary rounded-full hover:bg-blue-50 transition-colors shadow-sm bg-white border">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button onClick={() => deleteCompany(c)} className="p-2 text-gray-500 hover:text-bex-danger rounded-full hover:bg-red-50 transition-colors shadow-sm bg-white border">
                                                    <Trash className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredCompanies.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-16 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Briefcase className="h-16 w-16 mb-4 opacity-20" />
                                                <p className="text-lg font-medium text-gray-600">No se encontraron empresas</p>
                                                <p className="text-sm">Intenta con otro término de búsqueda o registra una nueva empresa.</p>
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
                            {editingCompany ? <Edit className="h-5 w-5"/> : <Building2 className="h-5 w-5"/>}
                            {editingCompany ? 'Editar Empresa' : 'Registrar Nueva Empresa'}
                        </DialogTitle>
                        <DialogDescription className="text-blue-100 mt-2 text-sm">
                            {editingCompany ? 'Modifica los datos de la empresa.' : 'Ingresa la información básica para registrar la empresa en el sistema.'}
                        </DialogDescription>
                    </div>
                    
                    <form onSubmit={submit} className="p-6 space-y-4 bg-white">
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700">Nombre de la Empresa / Razón Social *</label>
                            <Input value={data.name} onChange={e => setData('name', e.target.value)} required className="focus-visible:ring-bex-primary" placeholder="Ej. BEX Soluciones SAS" />
                            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">NIT / Identificador Tributario</label>
                                <Input value={data.tax_id} onChange={e => setData('tax_id', e.target.value)} className="focus-visible:ring-bex-primary" placeholder="Opcional" />
                                {errors.tax_id && <p className="text-red-500 text-xs">{errors.tax_id}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Código Interno</label>
                                <Input value={data.internal_code} onChange={e => setData('internal_code', e.target.value)} className="focus-visible:ring-bex-primary" placeholder="Ej. CLI-001" />
                                {errors.internal_code && <p className="text-red-500 text-xs">{errors.internal_code}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Correo de Contacto</label>
                                <Input type="email" value={data.contact_email} onChange={e => setData('contact_email', e.target.value)} className="focus-visible:ring-bex-primary" placeholder="contacto@empresa.com" />
                                {errors.contact_email && <p className="text-red-500 text-xs">{errors.contact_email}</p>}
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Teléfono</label>
                                <Input value={data.contact_phone} onChange={e => setData('contact_phone', e.target.value)} className="focus-visible:ring-bex-primary" placeholder="+57 300 000 0000" />
                                {errors.contact_phone && <p className="text-red-500 text-xs">{errors.contact_phone}</p>}
                            </div>
                        </div>

                        <div className="space-y-1.5 pt-2">
                            <label className="text-sm font-semibold text-gray-700">Estado de la Empresa</label>
                            <Select value={data.status} onValueChange={v => setData('status', v)} required>
                                <SelectTrigger className="focus:ring-bex-primary">
                                    <SelectValue placeholder="Selecciona estado" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ACTIVE">Activa</SelectItem>
                                    <SelectItem value="INACTIVE">Inactiva (Bloquear acceso)</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className="text-xs text-gray-500">Si inactivas la empresa, ninguno de sus usuarios podrá acceder a la plataforma.</p>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t mt-6">
                            <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
                            <Button type="submit" disabled={processing} className="w-full sm:w-auto bg-bex-primary hover:bg-blue-800 shadow-md">
                                {editingCompany ? 'Guardar Cambios' : 'Registrar Empresa'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </BexLayout>
    );
}
