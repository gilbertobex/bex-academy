import { useState, useMemo } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { PlusCircle, Search, Trash, Eye, Map, BookOpen } from 'lucide-react';

interface LearningPath {
    id: number;
    title: string;
    slug: string;
    status: string;
    created_at: string;
    creator: { name: string; last_name: string };
}

export default function Index({ auth, learningPaths }: PageProps<{ learningPaths: LearningPath[] }>) {
    const [isCreating, setIsCreating] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        description: '',
        status: 'DRAFT',
        visibility: 'INTERNAL'
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.learning-paths.store'), {
            onSuccess: () => {
                setIsCreating(false);
                reset();
            }
        });
    };
    
    const filteredPaths = useMemo(() => {
        return learningPaths.filter(path => path.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [learningPaths, searchQuery]);

    return (
        <BexLayout user={auth.user}>
            <Head title="Rutas de Aprendizaje" />

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-bex-primary to-blue-800 p-6 sm:p-8 rounded-2xl shadow-lg text-white">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
                            <Map className="h-6 w-6 sm:h-8 sm:w-8 text-blue-200" />
                            Rutas de Aprendizaje
                        </h1>
                        <p className="text-blue-100 max-w-xl text-sm sm:text-base">
                            Organiza y agrupa cursos en rutas para guiar el aprendizaje de los colaboradores.
                        </p>
                    </div>
                    <Button 
                        onClick={() => setIsCreating(!isCreating)} 
                        size="lg"
                        className="bg-white text-bex-primary hover:bg-gray-100 shadow-xl transition-all hover:scale-105 active:scale-95 border-none font-semibold w-full sm:w-auto"
                    >
                        <PlusCircle className="mr-2 h-5 w-5" /> Crear Ruta
                    </Button>
                </div>

                {isCreating && (
                    <Card className="border-0 shadow-xl rounded-2xl overflow-hidden animate-in fade-in slide-in-from-top-4">
                        <div className="bg-gradient-to-r from-bex-primary/10 to-blue-50 border-b p-6">
                            <CardTitle className="text-xl text-bex-primary flex items-center gap-2">
                                <PlusCircle className="h-5 w-5" /> Nueva Ruta de Aprendizaje
                            </CardTitle>
                            <CardDescription className="mt-1">Crea una nueva ruta para agrupar cursos.</CardDescription>
                        </div>
                        <CardContent className="p-6">
                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Título *</label>
                                        <Input value={data.title} onChange={e => setData('title', e.target.value)} required className="focus-visible:ring-bex-primary" placeholder="Ej. Onboarding Ventas" />
                                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Visibilidad</label>
                                        <select 
                                            className="w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-md shadow-sm"
                                            value={data.visibility}
                                            onChange={e => setData('visibility', e.target.value)}
                                        >
                                            <option value="INTERNAL">Interno (Solo Staff BEX)</option>
                                            <option value="PUBLIC">Público (Clientes/Aliados con Licencia)</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="text-sm font-semibold text-gray-700 mb-1 block">Descripción</label>
                                        <Input value={data.description} onChange={e => setData('description', e.target.value)} className="focus-visible:ring-bex-primary" placeholder="Breve descripción..." />
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4 border-t mt-4">
                                    <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={() => setIsCreating(false)}>Cancelar</Button>
                                    <Button type="submit" disabled={processing} className="w-full sm:w-auto bg-bex-primary hover:bg-blue-800 shadow-md">Crear Ruta</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Filters and List Card */}
                <Card className="border-0 shadow-xl rounded-2xl overflow-hidden bg-white/80 backdrop-blur-xl">
                    <div className="p-4 border-b bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="relative w-full sm:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input 
                                placeholder="Buscar rutas..." 
                                className="pl-10 bg-white border-gray-200 focus:ring-bex-primary focus:border-bex-primary rounded-full transition-shadow hover:shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 w-full sm:w-auto justify-end">
                            <Badge variant="secondary" className="px-3 py-1 bg-blue-100 text-blue-700 hover:bg-blue-200">
                                {learningPaths.length} Rutas
                            </Badge>
                        </div>
                    </div>

                    {/* Mobile View (Cards) */}
                    <div className="block md:hidden p-4 space-y-4 bg-gray-50/30">
                        {filteredPaths.map((path: any) => (
                            <div key={path.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm relative flex flex-col gap-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 border flex items-center justify-center text-purple-600 shadow-sm">
                                        <Map className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <Link href={route('admin.learning-paths.show', path.id)} className="font-semibold text-gray-900 truncate block hover:text-bex-primary">
                                            {path.title}
                                        </Link>
                                        <div className="text-gray-500 text-xs mt-0.5 truncate flex items-center gap-1">
                                            <span className="font-medium text-gray-700">Por:</span> {path.creator.name} {path.creator.last_name}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Badge className={path.status.toUpperCase() === 'PUBLISHED' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}>
                                        {path.status.toUpperCase() === 'PUBLISHED' ? 'Publicado' : path.status.toUpperCase() === 'DRAFT' ? 'Borrador' : path.status}
                                    </Badge>
                                    <Badge variant="outline" className={path.visibility === 'PUBLIC' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-orange-50 text-orange-700 border-orange-200'}>
                                        {path.visibility === 'PUBLIC' ? 'Pública' : 'Interna'}
                                    </Badge>
                                </div>

                                <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                                    <Link href={route('admin.learning-paths.show', path.id)} className="flex-1">
                                        <Button variant="outline" size="sm" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50">
                                            <Eye className="h-3.5 w-3.5 mr-1.5" /> Ver Detalles
                                        </Button>
                                    </Link>
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        onClick={() => {
                                            if (confirm('¿Eliminar ruta?')) router.delete(route('admin.learning-paths.destroy', path.id));
                                        }} 
                                        className="h-9 w-9 p-0 text-red-600 border-red-200 hover:bg-red-50 flex-shrink-0"
                                    >
                                        <Trash className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {filteredPaths.length === 0 && (
                            <div className="p-8 text-center bg-white rounded-xl border border-gray-200">
                                <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                                <p className="text-gray-900 font-medium">No se encontraron rutas</p>
                            </div>
                        )}
                    </div>

                    {/* Desktop View (Table) */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-white text-gray-500 border-b uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Título</th>
                                    <th className="px-6 py-4 font-semibold">Creador</th>
                                    <th className="px-6 py-4 font-semibold">Visibilidad</th>
                                    <th className="px-6 py-4 font-semibold">Estado</th>
                                    <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredPaths.map((path: any) => (
                                    <tr key={path.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 border flex items-center justify-center text-purple-600 font-bold shadow-sm">
                                                    <Map className="h-5 w-5" />
                                                </div>
                                                <Link href={route('admin.learning-paths.show', path.id)} className="font-semibold text-gray-900 hover:text-bex-primary hover:underline">
                                                    {path.title}
                                                </Link>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {path.creator.name} {path.creator.last_name}
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant="outline" className={path.visibility === 'PUBLIC' ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100'}>
                                                {path.visibility === 'PUBLIC' ? 'Pública' : 'Interna'}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge className={path.status.toUpperCase() === 'PUBLISHED' ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'}>
                                                {path.status.toUpperCase() === 'PUBLISHED' ? 'Publicado' : path.status.toUpperCase() === 'DRAFT' ? 'Borrador' : path.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link href={route('admin.learning-paths.show', path.id)} className="p-2 text-bex-primary hover:bg-blue-50 rounded-full transition-colors shadow-sm bg-white border">
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                                <button onClick={() => {
                                                    if (confirm('¿Eliminar ruta?')) {
                                                        router.delete(route('admin.learning-paths.destroy', path.id));
                                                    }
                                                }} className="p-2 text-gray-500 hover:text-bex-danger rounded-full hover:bg-red-50 transition-colors shadow-sm bg-white border">
                                                    <Trash className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredPaths.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-16 text-center">
                                            <div className="flex flex-col items-center justify-center text-gray-400">
                                                <BookOpen className="h-16 w-16 mb-4 opacity-20" />
                                                <p className="text-lg font-medium text-gray-600">No se encontraron rutas</p>
                                                <p className="text-sm">Intenta con otro término de búsqueda o crea una nueva ruta.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </BexLayout>
    );
}
