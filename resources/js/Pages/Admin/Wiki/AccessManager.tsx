import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Shield, Plus, ArrowLeft, Trash2, Building, Users } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import { useState } from 'react';

export default function AccessManager({ auth, grants, companies, roles, spaces }: PageProps<{ grants: any[], companies: any[], roles: any[], spaces: any[] }>) {
    
    const { data, setData, post, delete: destroy, processing, errors, reset } = useForm({
        grantable_type: 'Space', // Hardcoded to Space for now to keep UI simple
        grantable_id: '',
        assignee_type: 'Company',
        assignee_id: '',
    });

    const submitGrant = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.wiki.grants.store'), {
            onSuccess: () => reset('grantable_id', 'assignee_id')
        });
    };

    const revokeGrant = (id: number) => {
        if (confirm('¿Estás seguro de que deseas revocar este acceso?')) {
            destroy(route('admin.wiki.grants.destroy', id));
        }
    };

    return (
        <BexLayout user={auth.user}>
            <Head title="Permisos Wiki - Admin" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-4">
                        <Link 
                            href={route('admin.wiki.spaces.index')}
                            className="p-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:text-bex-primary hover:bg-blue-50 transition-colors shadow-sm"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                <Shield className="h-6 w-6 text-bex-primary" />
                                Gestión de Permisos (Wiki Grants)
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Asigna acceso a los Espacios Privados de la Wiki a empresas o roles.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Grant Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sticky top-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Plus className="h-5 w-5 text-bex-primary" />
                                Otorgar Nuevo Acceso
                            </h2>

                            <form onSubmit={submitGrant} className="space-y-5">
                                
                                <div>
                                    <InputLabel value="1. Selecciona el Espacio Privado" />
                                    <select
                                        className="mt-1 block w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-xl shadow-sm"
                                        value={data.grantable_id}
                                        onChange={e => setData('grantable_id', e.target.value)}
                                        required
                                    >
                                        <option value="" disabled>Elige un espacio...</option>
                                        {spaces.map(space => (
                                            <option key={space.id} value={space.id}>{space.name}</option>
                                        ))}
                                    </select>
                                    <InputError message={errors.grantable_id} className="mt-2" />
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <InputLabel value="2. ¿A quién le darás acceso?" />
                                    <div className="flex bg-gray-100 rounded-xl p-1 mt-2">
                                        <button
                                            type="button"
                                            onClick={() => { setData('assignee_type', 'Company'); setData('assignee_id', ''); }}
                                            className={`flex-1 text-sm font-medium py-2 rounded-lg transition-colors ${data.assignee_type === 'Company' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            <Building className="h-4 w-4 inline-block mr-1" /> Empresa
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => { setData('assignee_type', 'Role'); setData('assignee_id', ''); }}
                                            className={`flex-1 text-sm font-medium py-2 rounded-lg transition-colors ${data.assignee_type === 'Role' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            <Users className="h-4 w-4 inline-block mr-1" /> Rol Interno
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    {data.assignee_type === 'Company' ? (
                                        <select
                                            className="mt-1 block w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-xl shadow-sm"
                                            value={data.assignee_id}
                                            onChange={e => setData('assignee_id', e.target.value)}
                                            required
                                        >
                                            <option value="" disabled>Selecciona la Empresa...</option>
                                            {companies.map(company => (
                                                <option key={company.id} value={company.id}>{company.name}</option>
                                            ))}
                                        </select>
                                    ) : (
                                        <select
                                            className="mt-1 block w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-xl shadow-sm"
                                            value={data.assignee_id}
                                            onChange={e => setData('assignee_id', e.target.value)}
                                            required
                                        >
                                            <option value="" disabled>Selecciona el Rol...</option>
                                            {roles.map(role => (
                                                <option key={role.id} value={role.id}>{role.name}</option>
                                            ))}
                                        </select>
                                    )}
                                    <InputError message={errors.assignee_id} className="mt-2" />
                                </div>

                                <PrimaryButton className="w-full justify-center mt-6" disabled={processing}>
                                    Conceder Acceso
                                </PrimaryButton>
                            </form>
                        </div>
                    </div>

                    {/* Active Grants List */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                                <h2 className="text-lg font-bold text-gray-900">Accesos Activos</h2>
                            </div>
                            
                            <div className="divide-y divide-gray-100">
                                {grants.length > 0 ? (
                                    grants.map(grant => (
                                        <div key={grant.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Shield className="h-4 w-4 text-emerald-500" />
                                                    <span className="font-bold text-gray-900">
                                                        {grant.grantable?.name || 'Recurso Eliminado'}
                                                    </span>
                                                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                                                        {grant.grantable_type.split('\\').pop()}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                                                    <span>Concedido a:</span>
                                                    {grant.assignee_type.includes('Company') ? (
                                                        <span className="bg-blue-50 text-bex-primary font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-blue-100">
                                                            <Building className="h-3 w-3" /> {grant.assignee?.name || 'Empresa Eliminada'}
                                                        </span>
                                                    ) : (
                                                        <span className="bg-purple-50 text-purple-700 font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-purple-100">
                                                            <Users className="h-3 w-3" /> {grant.assignee?.name || 'Rol Eliminado'}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <button 
                                                onClick={() => revokeGrant(grant.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                                                title="Revocar acceso"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-12 text-center">
                                        <Shield className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                                        <h3 className="text-lg font-medium text-gray-900">Sin permisos configurados</h3>
                                        <p className="text-gray-500 mt-1">
                                            Utiliza el formulario lateral para conceder acceso a los espacios privados.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </BexLayout>
    );
}
