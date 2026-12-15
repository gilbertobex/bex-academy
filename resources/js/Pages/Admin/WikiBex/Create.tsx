import { Head, Link, useForm } from '@inertiajs/react';
import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { ArrowLeft, Save } from 'lucide-react';

export default function Create({ auth }: PageProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        code: '',
        excerpt: '',
        tags: '',
        status: 'DRAFT',
        visibility: 'INTERNAL',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.wikibex.publications.store'));
    };

    return (
        <BexLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('admin.wikibex.publications.index')} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </Link>
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">Nueva Publicación WikiBEX</h2>
                </div>
            }
        >
            <Head title="Nueva Publicación" />

            <div className="max-w-4xl mx-auto sm:px-6 lg:px-8 py-8">
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6 text-gray-900">
                        <form onSubmit={submit} className="space-y-6">
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700">Título</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary"
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                        placeholder="Ej. Cómo configurar el integrador BEX"
                                        required
                                    />
                                    {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Código de Referencia (Opcional)</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary font-mono uppercase"
                                        value={data.code}
                                        onChange={e => setData('code', e.target.value.toUpperCase())}
                                        placeholder="PRO-001"
                                    />
                                    {errors.code && <p className="text-red-500 text-xs mt-1">{errors.code}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Etiquetas (Separadas por coma)</label>
                                    <input 
                                        type="text" 
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary"
                                        value={data.tags}
                                        onChange={e => setData('tags', e.target.value)}
                                        placeholder="inventario, sincronización, error"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700">Visibilidad</label>
                                    <select 
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary"
                                        value={data.visibility}
                                        onChange={e => setData('visibility', e.target.value)}
                                        required
                                    >
                                        <option value="INTERNAL">Uso Interno (Privado - Solo BEX)</option>
                                        <option value="PUBLIC">Consulta Externa (Público - Aliados y BEX)</option>
                                    </select>
                                    {errors.visibility && <p className="text-red-500 text-xs mt-1">{errors.visibility}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700">Extracto / Descripción corta</label>
                                    <textarea 
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary"
                                        rows={2}
                                        value={data.excerpt}
                                        onChange={e => setData('excerpt', e.target.value)}
                                        placeholder="Una breve descripción que aparecerá en los resultados de búsqueda..."
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t border-gray-100">
                                <Button type="submit" disabled={processing} className="bg-bex-primary hover:bg-blue-800">
                                    <Save className="mr-2 h-4 w-4" />
                                    Continuar para añadir contenido
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </BexLayout>
    );
}
