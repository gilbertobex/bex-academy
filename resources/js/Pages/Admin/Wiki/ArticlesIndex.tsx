import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Book, Plus, Edit, Trash2, Globe, Search, Filter, Eye } from 'lucide-react';
import TextInput from '@/Components/TextInput';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Badge } from '@/Components/ui/badge';
import { Button } from '@/Components/ui/button';
import { Card } from '@/Components/ui/card';

export default function ArticlesIndex({ auth, articles, spaces, filters }: PageProps<{ articles: any, spaces: any[], filters: any }>) {
    
    const { data, setData, get } = useForm({
        search: filters.search || '',
        space_id: filters.space_id || '',
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        get(route('admin.wiki.articles.index'));
    };

    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de que deseas eliminar este artículo?')) {
            router.delete(route('admin.wiki.articles.destroy', id));
        }
    };

    return (
        <BexLayout user={auth.user}>
            <Head title="Artículos - WikiBEX" />

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-bex-primary to-blue-800 p-6 sm:p-8 rounded-2xl shadow-lg text-white">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
                            <Book className="h-6 w-6 sm:h-8 sm:w-8 text-blue-200" />
                            Artículos de WikiBEX
                        </h1>
                        <p className="text-blue-100 max-w-xl text-sm sm:text-base">
                            Administra todos los artículos publicados o en borrador.
                        </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                        <Link 
                            href={route('admin.wiki.spaces.index')}
                            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors w-full sm:w-auto border border-white/20"
                        >
                            Ver Espacios
                        </Link>
                        <Link 
                            href={route('admin.wiki.articles.create')}
                            className="bg-white text-bex-primary hover:bg-gray-100 shadow-xl transition-all hover:scale-105 active:scale-95 border-none px-4 py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 w-full sm:w-auto"
                        >
                            <Plus className="h-4 w-4" />
                            Nuevo Artículo
                        </Link>
                    </div>
                </div>

                {/* Filters and List Card */}
                <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-white/80 backdrop-blur-xl">
                    <div className="p-4 border-b bg-gray-50/50">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <TextInput
                                        type="text"
                                        className="pl-10 w-full rounded-full border-gray-200 focus:ring-bex-primary focus:border-bex-primary"
                                        placeholder="Buscar por título..."
                                        value={data.search}
                                        onChange={e => setData('search', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="md:w-64">
                                <select
                                    className="w-full border-gray-200 focus:border-bex-primary focus:ring-bex-primary rounded-full shadow-sm text-sm py-2"
                                    value={data.space_id}
                                    onChange={e => setData('space_id', e.target.value)}
                                >
                                    <option value="">Todos los espacios</option>
                                    {spaces.map((space: any) => (
                                        <option key={space.id} value={space.id}>{space.name}</option>
                                    ))}
                                </select>
                            </div>
                            <Button 
                                type="submit"
                                variant="secondary"
                                className="rounded-full shadow-sm"
                            >
                                <Filter className="h-4 w-4 mr-2" /> Filtrar
                            </Button>
                        </form>
                    </div>

                    {/* Mobile View (Cards) */}
                    <div className="block md:hidden p-4 space-y-4 bg-gray-50/30">
                        {articles.data.map((article: any) => (
                            <div key={article.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm relative flex flex-col gap-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0 flex-1">
                                        <div className="font-bold text-gray-900 truncate mb-1">{article.title}</div>
                                        <div className="text-sm font-medium text-gray-800 truncate">{article.category?.space?.name}</div>
                                        <div className="text-xs text-gray-500 truncate">{article.category?.name}</div>
                                    </div>
                                    <Badge className={
                                        article.status === 'PUBLISHED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 flex-shrink-0 text-[10px] px-1.5' : 
                                        article.status === 'DRAFT' ? 'bg-amber-50 text-amber-600 border-amber-100 flex-shrink-0 text-[10px] px-1.5' : 
                                        'bg-gray-100 text-gray-600 border-gray-200 flex-shrink-0 text-[10px] px-1.5'
                                    }>
                                        {article.status === 'PUBLISHED' ? 'Publicado' : article.status === 'DRAFT' ? 'Borrador' : 'Archivado'}
                                    </Badge>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Actualizado</div>
                                        <div className="font-medium text-gray-700">
                                            {format(new Date(article.last_updated_at || article.updated_at), "d MMM, yyyy", { locale: es })}
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                                        <div className="text-gray-400 font-medium mb-1 uppercase tracking-wider text-[10px]">Vistas</div>
                                        <div className="flex items-center gap-1.5 font-medium text-gray-700">
                                            <Eye className="h-3.5 w-3.5 text-gray-400" /> {article.views_count}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                                    <Link 
                                        href={route('wiki.article.show', article.slug)}
                                        className="flex-1"
                                    >
                                        <Button variant="outline" size="sm" className="w-full text-green-600 border-green-200 hover:bg-green-50">
                                            <Globe className="h-3.5 w-3.5 mr-1.5" /> Ver
                                        </Button>
                                    </Link>
                                    <Link 
                                        href={route('admin.wiki.articles.edit', article.id)}
                                        className="flex-1"
                                    >
                                        <Button variant="outline" size="sm" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50">
                                            <Edit className="h-3.5 w-3.5 mr-1.5" /> Editar
                                        </Button>
                                    </Link>
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        onClick={() => handleDelete(article.id)}
                                        className="h-9 w-9 p-0 text-red-600 border-red-200 hover:bg-red-50 flex-shrink-0"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {articles.data.length === 0 && (
                            <div className="p-8 text-center bg-white rounded-xl border border-gray-200">
                                <Book className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                                <p className="text-gray-900 font-medium">No se encontraron artículos</p>
                            </div>
                        )}
                    </div>

                    {/* Desktop View (Table) */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 border-b uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Título</th>
                                    <th className="px-6 py-4 font-semibold">Espacio / Categoría</th>
                                    <th className="px-6 py-4 font-semibold">Estado</th>
                                    <th className="px-6 py-4 font-semibold">Actualizado</th>
                                    <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {articles.data.map((article: any) => (
                                    <tr key={article.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-gray-900">{article.title}</div>
                                            <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                                <Eye className="h-3 w-3" /> {article.views_count} vistas
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-gray-900">{article.category?.space?.name}</div>
                                            <div className="text-xs text-gray-500">{article.category?.name}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge className={
                                                article.status === 'PUBLISHED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                                article.status === 'DRAFT' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                                                'bg-gray-100 text-gray-600 border-gray-200'
                                            }>
                                                {article.status === 'PUBLISHED' ? 'Publicado' : article.status === 'DRAFT' ? 'Borrador' : 'Archivado'}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {format(new Date(article.last_updated_at || article.updated_at), "d MMM, yyyy", { locale: es })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link 
                                                    href={route('wiki.article.show', article.slug)}
                                                    className="p-2 text-gray-500 hover:text-green-600 rounded-full hover:bg-green-50 transition-colors shadow-sm bg-white border"
                                                    title="Ver Artículo Público"
                                                >
                                                    <Globe className="h-4 w-4" />
                                                </Link>
                                                <Link 
                                                    href={route('admin.wiki.articles.edit', article.id)}
                                                    className="p-2 text-gray-500 hover:text-bex-primary rounded-full hover:bg-blue-50 transition-colors shadow-sm bg-white border"
                                                    title="Editar"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                                <button 
                                                    onClick={() => handleDelete(article.id)}
                                                    className="p-2 text-gray-500 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors shadow-sm bg-white border"
                                                    title="Eliminar"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {articles.data.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-16 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <Book className="h-16 w-16 mb-4 opacity-20" />
                                                <p className="text-lg font-medium text-gray-600">No se encontraron artículos</p>
                                                <p className="text-sm">Intenta con otro término de búsqueda.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>

                {/* Simple Pagination Placeholder (Add real if needed) */}
                {articles.links && articles.links.length > 3 && (
                    <div className="mt-6 flex justify-center gap-1">
                        {articles.links.map((link: any, index: number) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded-lg text-sm font-medium border ${link.active ? 'bg-bex-primary text-white border-bex-primary' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'} ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                preserveScroll
                            />
                        ))}
                    </div>
                )}
            </div>
        </BexLayout>
    );
}
