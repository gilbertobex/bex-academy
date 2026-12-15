import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Card, CardContent } from '@/Components/ui/card';
import { BookOpen, Search, Map, PlayCircle } from 'lucide-react';
import { Input } from '@/Components/ui/input';
import { useState } from 'react';

export default function Index({ auth, learningPaths }: PageProps<{ learningPaths: any[] }>) {
    const [search, setSearch] = useState('');

    const filteredPaths = learningPaths.filter(path => 
        path.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <BexLayout user={auth.user}>
            <Head title="Catálogo de Aprendizaje" />

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-bex-primary to-blue-800 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                        <Map className="w-64 h-64 text-white" />
                    </div>
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                            Bienvenido a <span className="text-blue-300">BEX Academy</span>
                        </h1>
                        <p className="text-lg md:text-xl text-blue-100 mb-8 opacity-90 leading-relaxed">
                            Explora nuestras Rutas de Aprendizaje diseñadas para impulsar tu carrera y potenciar tus habilidades.
                        </p>
                        <div className="relative max-w-md">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input 
                                placeholder="¿Qué quieres aprender hoy?" 
                                className="pl-12 py-6 bg-white/10 border-white/20 text-white placeholder:text-blue-200 focus:bg-white/20 focus:ring-blue-300 rounded-full text-lg shadow-inner backdrop-blur-sm"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-bex-primary" />
                        Rutas de Aprendizaje Disponibles
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredPaths.map((path) => (
                            <Link key={path.id} href={route('catalog.show', path.slug)} className="group block">
                                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 overflow-hidden bg-white flex flex-col">
                                    <div className="h-32 bg-gradient-to-br from-blue-100 to-indigo-50 relative shrink-0">
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm">
                                            <PlayCircle className="w-12 h-12 text-white" />
                                        </div>
                                    </div>
                                    <CardContent className="p-6 flex-1 flex flex-col">
                                        <div className="bg-bex-primary text-white p-3 rounded-xl shadow-md inline-flex mb-4 w-fit transform transition-transform group-hover:scale-110">
                                            <Map className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-bex-primary transition-colors line-clamp-2">
                                                {path.title}
                                            </h3>
                                            <p className="text-gray-500 text-sm line-clamp-3 mb-4">
                                                {path.description || 'Sin descripción disponible.'}
                                            </p>
                                        </div>
                                        <div className="flex items-center text-sm font-medium text-bex-primary mt-auto pt-4 border-t border-gray-100">
                                            <span>{path.courses_count || 0} cursos incluidos</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>

                    {filteredPaths.length === 0 && (
                        <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <Map className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-700">No se encontraron rutas</h3>
                            <p className="text-gray-500 mt-2">Intenta ajustar tu búsqueda o vuelve más tarde para ver nuevo contenido.</p>
                        </div>
                    )}
                </div>
            </div>
        </BexLayout>
    );
}
