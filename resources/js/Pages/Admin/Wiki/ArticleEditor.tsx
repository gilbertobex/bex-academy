import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Book, Save, ArrowLeft, Layout } from 'lucide-react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { useState, useEffect } from 'react';
import TipTapEditor from '@/Components/Wiki/TipTapEditor';

export default function ArticleEditor({ auth, spaces, article, defaultSpaceId }: PageProps<{ spaces: any[], article?: any, defaultSpaceId?: string }>) {
    
    // Auto-select category if editing or default space is provided
    const getInitialCategory = () => {
        if (article) return article.wiki_category_id;
        if (defaultSpaceId) {
            const space = spaces.find(s => s.id.toString() === defaultSpaceId);
            if (space && space.categories.length > 0) return space.categories[0].id;
        }
        return '';
    };

    const { data, setData, post, put, processing, errors } = useForm({
        wiki_category_id: getInitialCategory(),
        title: article?.title || '',
        content: article?.content || '',
        status: article?.status || 'DRAFT',
        commit_message: '' // Only used for updates
    });

    const isEditing = !!article;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (isEditing) {
            put(route('admin.wiki.articles.update', article.id));
        } else {
            post(route('admin.wiki.articles.store'));
        }
    };

    return (
        <BexLayout user={auth.user}>
            <Head title={isEditing ? `Editar - ${article.title}` : 'Nuevo Artículo'} />

            <div className="max-w-5xl mx-auto py-6 sm:px-6 lg:px-8">
                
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
                            <h1 className="text-2xl font-bold text-gray-900">
                                {isEditing ? 'Editar Artículo' : 'Nuevo Artículo'}
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                {isEditing ? 'Modificando la base de conocimiento.' : 'Agregando contenido a la base de conocimiento.'}
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Main Editor Area */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
                                <div className="space-y-6">
                                    <div>
                                        <InputLabel htmlFor="title" value="Título del Artículo" />
                                        <TextInput
                                            id="title"
                                            type="text"
                                            className="mt-1 block w-full text-lg font-medium"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            placeholder="Ej. Manual de Integración API"
                                            required
                                        />
                                        <InputError message={errors.title} className="mt-2" />
                                    </div>

                                    <div>
                                        <div className="flex flex-col mb-2">
                                            <InputLabel htmlFor="content" value="Contenido del Artículo" />
                                            <span className="text-xs text-gray-500 mt-1">El Título del Artículo (H1) se mostrará automáticamente en la vista pública. Usa el editor para el cuerpo (puedes comenzar con un Título 2 para tus secciones).</span>
                                        </div>
                                        
                                        <TipTapEditor 
                                            value={data.content}
                                            onChange={(content) => setData('content', content)}
                                            placeholder="Escribe el cuerpo del artículo aquí..."
                                        />
                                        
                                        <InputError message={errors.content} className="mt-2" />
                                    </div>

                                    {isEditing && (
                                        <div className="pt-4 border-t border-gray-100">
                                            <InputLabel htmlFor="commit_message" value="Mensaje de Versión (Opcional)" />
                                            <TextInput
                                                id="commit_message"
                                                type="text"
                                                className="mt-1 block w-full text-sm"
                                                value={data.commit_message}
                                                onChange={e => setData('commit_message', e.target.value)}
                                                placeholder="¿Qué cambiaste en esta versión? Ej. Se actualizó la tabla de precios."
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Config */}
                        <div className="space-y-6">
                            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Layout className="h-5 w-5 text-bex-primary" />
                                    Clasificación
                                </h3>

                                <div className="space-y-5">
                                    <div>
                                        <InputLabel value="Categoría" />
                                        <select
                                            className="mt-1 block w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-xl shadow-sm text-sm"
                                            value={data.wiki_category_id}
                                            onChange={e => setData('wiki_category_id', e.target.value)}
                                            required
                                        >
                                            <option value="" disabled>Seleccione una categoría</option>
                                            {spaces.map(space => (
                                                <optgroup key={space.id} label={`Espacio: ${space.name}`}>
                                                    {space.categories && space.categories.length > 0 ? (
                                                        space.categories.map((cat: any) => (
                                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                                        ))
                                                    ) : (
                                                        <option disabled value={`disabled-${space.id}`}>--- Sin categorías creadas ---</option>
                                                    )}
                                                </optgroup>
                                            ))}
                                        </select>
                                        <InputError message={errors.wiki_category_id} className="mt-2" />
                                    </div>

                                    <div>
                                        <InputLabel value="Estado de Publicación" />
                                        <select
                                            className="mt-1 block w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-xl shadow-sm text-sm"
                                            value={data.status}
                                            onChange={e => setData('status', e.target.value)}
                                            required
                                        >
                                            <option value="DRAFT">Borrador (Oculto)</option>
                                            <option value="PUBLISHED">Publicado (Visible)</option>
                                            <option value="ARCHIVED">Archivado (Solo lectura)</option>
                                        </select>
                                        <InputError message={errors.status} className="mt-2" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 rounded-3xl border border-blue-100 p-6 flex flex-col gap-3">
                                <PrimaryButton 
                                    className="w-full justify-center py-3 rounded-xl text-base" 
                                    disabled={processing}
                                >
                                    <Save className="h-5 w-5 mr-2" />
                                    {isEditing ? 'Guardar Cambios' : 'Crear Artículo'}
                                </PrimaryButton>
                                <Link 
                                    href={route('admin.wiki.articles.index')}
                                    className="w-full inline-flex justify-center items-center px-4 py-3 bg-white border border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-bex-primary focus:ring-offset-2 disabled:opacity-25 transition ease-in-out duration-150 text-base"
                                >
                                    Cancelar
                                </Link>
                            </div>
                        </div>

                    </div>
                </form>
            </div>
        </BexLayout>
    );
}
