import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Book, Folder, Shield, Globe, Plus, Settings, Edit, Trash2, ListTree, FileText, X } from 'lucide-react';
import { useState } from 'react';
import Modal from '@/Components/Modal';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function WikiAdminIndex({ auth, spaces }: PageProps<{ spaces: any[] }>) {
    const [isCreating, setIsCreating] = useState(false);
    const [editingSpace, setEditingSpace] = useState<any>(null);
    
    const [isManagingCategories, setIsManagingCategories] = useState(false);
    const [selectedSpaceForCategories, setSelectedSpaceForCategories] = useState<any>(null);
    const [editingCategory, setEditingCategory] = useState<any>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        description: '',
        is_private: false,
    });

    const categoryForm = useForm({
        name: '',
        description: '',
        wiki_space_id: '',
    });

    const submitSpace = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingSpace) {
            put(route('admin.wiki.spaces.update', editingSpace.id), {
                onSuccess: () => {
                    setIsCreating(false);
                    setEditingSpace(null);
                    reset();
                }
            });
        } else {
            post(route('admin.wiki.spaces.store'), {
                onSuccess: () => {
                    setIsCreating(false);
                    reset();
                }
            });
        }
    };

    const submitCategory = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingCategory) {
            categoryForm.put(route('admin.wiki.categories.update', editingCategory.id), {
                onSuccess: () => {
                    setEditingCategory(null);
                    categoryForm.reset('name', 'description');
                }
            });
        } else {
            categoryForm.post(route('admin.wiki.categories.store'), {
                onSuccess: () => {
                    categoryForm.reset('name', 'description');
                }
            });
        }
    };

    const openEditModal = (space: any) => {
        setEditingSpace(space);
        setData({
            name: space.name,
            description: space.description || '',
            is_private: space.is_private,
        });
        setIsCreating(true);
    };

    const openCategoryModal = (space: any) => {
        setSelectedSpaceForCategories(space);
        categoryForm.setData('wiki_space_id', space.id);
        setIsManagingCategories(true);
    };

    const editCategory = (category: any) => {
        setEditingCategory(category);
        categoryForm.setData({
            name: category.name,
            description: category.description || '',
            wiki_space_id: selectedSpaceForCategories.id,
        });
    };

    const deleteCategory = (id: number) => {
        if (confirm('¿Estás seguro de que deseas eliminar esta categoría? Solo puedes eliminarla si no tiene artículos.')) {
            router.delete(route('admin.wiki.categories.destroy', id));
        }
    };

    return (
        <BexLayout user={auth.user}>
            <Head title="Admin - WikiBEX" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                            <Book className="h-8 w-8 text-bex-primary" />
                            Gestión de WikiBEX
                        </h1>
                        <p className="mt-2 text-gray-600">
                            Administra los espacios de conocimiento y sus categorías.
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <Link 
                            href={route('admin.wiki.articles.index')}
                            className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm hover:bg-gray-50 transition-colors"
                        >
                            <FileText className="h-4 w-4" />
                            Ver Artículos
                        </Link>
                        <Link 
                            href={route('admin.wiki.grants.index')}
                            className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm hover:bg-gray-50 transition-colors"
                        >
                            <Settings className="h-4 w-4" />
                            Permisos (Grants)
                        </Link>
                        <button 
                            onClick={() => {
                                setEditingSpace(null);
                                reset();
                                setIsCreating(true);
                            }}
                            className="bg-bex-primary text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-md hover:bg-blue-700 transition-colors"
                        >
                            <Plus className="h-4 w-4" />
                            Nuevo Espacio
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {spaces.map(space => (
                        <div key={space.id} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                                <div className="h-12 w-12 rounded-xl bg-blue-50 text-bex-primary flex items-center justify-center">
                                    <Folder className="h-6 w-6" />
                                </div>
                                <div className="flex items-center gap-2">
                                    {space.is_private ? (
                                        <span className="bg-amber-50 text-amber-600 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 border border-amber-100">
                                            <Shield className="h-3 w-3" /> Privado
                                        </span>
                                    ) : (
                                        <span className="bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 border border-emerald-100">
                                            <Globe className="h-3 w-3" /> Público
                                        </span>
                                    )}
                                </div>
                            </div>
                            
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{space.name}</h3>
                            <p className="text-sm text-gray-500 mb-6 flex-grow line-clamp-2">
                                {space.description || 'Sin descripción'}
                            </p>
                            
                            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                                <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                                    <span className="block font-bold text-gray-900 text-lg">{space.categories_count}</span>
                                    <span className="text-gray-500 text-xs">Categorías</span>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
                                    <span className="block font-bold text-gray-900 text-lg">{space.access_grants_count}</span>
                                    <span className="text-gray-500 text-xs">Grants</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => openCategoryModal(space)}
                                className="w-full flex items-center justify-center gap-2 bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200 transition-colors py-2 rounded-xl text-sm font-bold mb-4"
                            >
                                <ListTree className="h-4 w-4" />
                                Gestionar Categorías
                            </button>

                            <div className="pt-4 border-t border-gray-100 flex items-center gap-2">
                                <Link 
                                    href={route('admin.wiki.articles.create', { space_id: space.id })}
                                    className="flex-1 bg-bex-primary/10 text-bex-primary hover:bg-bex-primary hover:text-white transition-colors text-center py-2 rounded-xl text-sm font-bold"
                                >
                                    + Artículo
                                </Link>
                                <Link 
                                    href={route('wiki.space.show', space.slug)} 
                                    className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                    title="Vista Previa"
                                >
                                    <Globe className="h-4 w-4" />
                                </Link>
                                <button onClick={() => openEditModal(space)} className="p-2 text-gray-400 hover:text-bex-primary hover:bg-blue-50 rounded-lg transition-colors" title="Editar Espacio">
                                    <Edit className="h-4 w-4" />
                                </button>
                                <Link href={route('admin.wiki.spaces.destroy', space.id)} method="delete" as="button" className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar Espacio">
                                    <Trash2 className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    ))}

                    {spaces.length === 0 && (
                        <div className="col-span-full bg-white rounded-3xl p-12 text-center border border-dashed border-gray-300">
                            <Folder className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900">No hay espacios creados</h3>
                            <p className="mt-1 text-gray-500">Comienza creando el primer espacio para organizar la Wiki.</p>
                            <button 
                                onClick={() => setIsCreating(true)}
                                className="mt-6 inline-flex items-center px-4 py-2 bg-bex-primary border border-transparent rounded-xl font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Crear Espacio
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Space Modal */}
            <Modal show={isCreating} onClose={() => setIsCreating(false)} maxWidth="md">
                <form onSubmit={submitSpace} className="p-6">
                    <div className="flex justify-between items-start mb-6">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <Folder className="h-5 w-5 text-bex-primary" />
                            {editingSpace ? 'Editar Espacio' : 'Crear Nuevo Espacio'}
                        </h2>
                        <button type="button" onClick={() => setIsCreating(false)} className="text-gray-400 hover:text-gray-600 p-1">
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <InputLabel htmlFor="name" value="Nombre del Espacio" />
                            <TextInput
                                id="name"
                                type="text"
                                className="mt-1 block w-full"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                required
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        <div>
                            <InputLabel htmlFor="description" value="Descripción" />
                            <textarea
                                id="description"
                                className="border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-xl shadow-sm mt-1 block w-full h-24 resize-none"
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            />
                            <InputError message={errors.description} className="mt-2" />
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <div className="flex items-center h-5 mt-0.5">
                                    <input
                                        type="checkbox"
                                        checked={data.is_private}
                                        onChange={(e) => setData('is_private', e.target.checked)}
                                        className="w-4 h-4 text-bex-primary bg-gray-100 border-gray-300 rounded focus:ring-bex-primary"
                                    />
                                </div>
                                <div>
                                    <span className="block text-sm font-bold text-gray-900">Espacio Privado</span>
                                    <span className="block text-xs text-gray-500 mt-1">
                                        Si se marca, este espacio estará oculto por defecto. Deberás asignar permisos manualmente a Empresas o Roles específicos.
                                    </span>
                                </div>
                            </label>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <SecondaryButton onClick={() => setIsCreating(false)}>Cancelar</SecondaryButton>
                        <PrimaryButton disabled={processing}>{editingSpace ? 'Guardar Cambios' : 'Crear Espacio'}</PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Manage Categories Modal */}
            <Modal show={isManagingCategories} onClose={() => {
                setIsManagingCategories(false);
                setEditingCategory(null);
                categoryForm.reset();
            }} maxWidth="lg">
                <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <ListTree className="h-5 w-5 text-bex-primary" />
                            Categorías de {selectedSpaceForCategories?.name}
                        </h2>
                        <button type="button" onClick={() => {
                            setIsManagingCategories(false);
                            setEditingCategory(null);
                            categoryForm.reset();
                        }} className="text-gray-400 hover:text-gray-600 p-1">
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">Administra las categorías de este espacio. Debes tener al menos una categoría para poder crear artículos.</p>

                    <div className="mb-8 max-h-60 overflow-y-auto">
                        {selectedSpaceForCategories?.categories && selectedSpaceForCategories.categories.length > 0 ? (
                            <ul className="divide-y divide-gray-100 border border-gray-200 rounded-xl">
                                {selectedSpaceForCategories.categories.map((cat: any) => (
                                    <li key={cat.id} className="flex justify-between items-center p-3 hover:bg-gray-50">
                                        <div>
                                            <span className="font-semibold text-gray-900 block">{cat.name}</span>
                                            <span className="text-xs text-gray-500">{cat.articles?.length || 0} artículos</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => editCategory(cat)}
                                                className="p-1.5 text-gray-400 hover:text-bex-primary hover:bg-blue-50 rounded-lg transition-colors"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button 
                                                onClick={() => deleteCategory(cat.id)}
                                                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-500 text-sm">
                                No hay categorías creadas en este espacio.
                            </div>
                        )}
                    </div>

                    <div className="bg-gray-50 -mx-6 -mb-6 p-6 border-t border-gray-200">
                        <h3 className="text-sm font-bold text-gray-900 mb-3">{editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
                        <form onSubmit={submitCategory} className="flex items-start gap-3">
                            <div className="flex-1 space-y-3">
                                <div>
                                    <TextInput
                                        type="text"
                                        className="block w-full text-sm"
                                        placeholder="Nombre de la categoría"
                                        value={categoryForm.data.name}
                                        onChange={e => categoryForm.setData('name', e.target.value)}
                                        required
                                    />
                                    <InputError message={categoryForm.errors.name} className="mt-1" />
                                </div>
                            </div>
                            <PrimaryButton disabled={categoryForm.processing} className="flex-shrink-0 mt-0.5">
                                {editingCategory ? 'Actualizar' : 'Agregar'}
                            </PrimaryButton>
                            {editingCategory && (
                                <SecondaryButton 
                                    onClick={() => {
                                        setEditingCategory(null);
                                        categoryForm.reset('name', 'description');
                                    }} 
                                    className="flex-shrink-0 mt-0.5"
                                >
                                    Cancelar
                                </SecondaryButton>
                            )}
                        </form>
                    </div>
                </div>
            </Modal>

        </BexLayout>
    );
}
