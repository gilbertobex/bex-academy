// @ts-nocheck
import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Plus, Settings2, Trash2, Edit3, ClipboardList } from 'lucide-react';
import Modal from '@/Components/Modal';

export default function DiagnosticIndex({ tests }) {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        is_active: true,
    });

    const submitCreate = (e) => {
        e.preventDefault();
        router.post(route('admin.diagnostic.tests.store'), formData, {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                setFormData({ title: '', description: '', is_active: true });
            }
        });
    };

    const deleteTest = (id) => {
        if (confirm('¿Estás seguro de eliminar este test de diagnóstico?')) {
            router.delete(route('admin.diagnostic.tests.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Centro de Diagnóstico (Admin)</h2>}
        >
            <Head title="Diagnósticos - Admin" />

            <div className="py-12 max-w-7xl mx-auto sm:px-6 lg:px-8">
                
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <ClipboardList className="h-6 w-6 text-indigo-600" />
                            Tests de Madurez Digital
                        </h3>
                        <p className="text-gray-600 mt-1">Gestiona las evaluaciones que ayudarán a tus clientes a descubrir su nivel de madurez tecnológica.</p>
                    </div>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Nuevo Test
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tests.map(test => (
                        <div key={test.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`px-2 py-1 text-xs font-semibold rounded-full ${test.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
                                    {test.is_active ? 'Activo' : 'Inactivo'}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => deleteTest(test.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            
                            <h4 className="text-lg font-bold text-gray-900 mb-2">{test.title}</h4>
                            <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-grow">{test.description}</p>
                            
                            <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                <span className="text-xs text-gray-500 font-medium">
                                    {test.questions_count} preguntas
                                </span>
                                <Link
                                    href={route('admin.diagnostic.tests.show', test.id)}
                                    className="text-indigo-600 hover:text-indigo-800 font-medium text-sm flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
                                >
                                    <Settings2 size={16} />
                                    Constructor
                                </Link>
                            </div>
                        </div>
                    ))}
                    
                    {tests.length === 0 && (
                        <div className="col-span-full bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                            <ClipboardList className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <h4 className="text-lg font-medium text-gray-900 mb-1">No hay tests creados</h4>
                            <p className="text-gray-500">Crea el primer test de diagnóstico para comenzar.</p>
                        </div>
                    )}
                </div>
            </div>

            <Modal show={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)}>
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Crear Nuevo Test de Diagnóstico</h2>
                    <form onSubmit={submitCreate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Título</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Descripción</label>
                            <textarea
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                rows="3"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                                checked={formData.is_active}
                                onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                            />
                            <label className="ml-2 block text-sm text-gray-900">Activo</label>
                        </div>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setIsCreateModalOpen(false)}
                                className="bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-md"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 rounded-md"
                            >
                                Crear Test
                            </button>
                        </div>
                    </form>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}
