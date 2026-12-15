import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import { Input } from '@/Components/ui/input';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { Search, Book, FileText, ArrowRight, Loader2, Calendar, Heart, MessageSquare } from 'lucide-react';
import axios from 'axios';
import { debounce } from 'lodash';
import { Badge } from '@/Components/ui/badge';

export default function Index({ auth, latestPublications }: PageProps<{ latestPublications: any[] }>) {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);

    const performSearch = debounce(async (term: string) => {
        if (!term) {
            setResults([]);
            setIsSearching(false);
            setHasSearched(false);
            return;
        }

        setIsSearching(true);
        setHasSearched(true);
        try {
            const response = await axios.get(route('wikibex.search'), { params: { q: term } });
            setResults(response.data.data);
        } catch (error) {
            console.error('Error searching:', error);
        } finally {
            setIsSearching(false);
        }
    }, 400);

    useEffect(() => {
        performSearch(searchTerm);
        return () => performSearch.cancel();
    }, [searchTerm]);

    return (
        <BexLayout user={auth.user}>
            <Head title="Centro de Conocimiento WikiBEX" />

            {/* Hero Search Section */}
            <div className="bg-gradient-to-br from-bex-secondary to-blue-900 -mx-4 sm:-mx-6 -mt-6 px-4 sm:px-6 py-16 text-center shadow-inner relative overflow-hidden">
                
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute top-12 -right-12 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                </div>

                <div className="relative z-10 max-w-3xl mx-auto">
                    <Book className="h-16 w-16 text-white mx-auto mb-6 opacity-90" />
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                        Centro de Conocimiento
                    </h1>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
                        Encuentra soluciones, guías, manuales y todo lo que necesitas saber sobre el ecosistema BEX.
                    </p>
                    
                    <div className="relative max-w-2xl mx-auto">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            {isSearching ? (
                                <Loader2 className="h-6 w-6 text-gray-400 animate-spin" />
                            ) : (
                                <Search className="h-6 w-6 text-gray-400" />
                            )}
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-12 pr-4 py-4 md:text-lg border-0 rounded-2xl ring-1 ring-inset ring-gray-300 focus:ring-4 focus:ring-bex-primary bg-white shadow-2xl transition-all text-gray-900"
                            placeholder="Buscar por error, procedimiento, concepto..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                {/* Search Results */}
                {hasSearched ? (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                            {results.length > 0 ? (
                                <>Resultados para "<span className="text-bex-primary">{searchTerm}</span>"</>
                            ) : (
                                <>No se encontraron resultados para "<span className="text-red-500">{searchTerm}</span>"</>
                            )}
                        </h2>
                        
                        <div className="space-y-4">
                            {results.map((pub: any) => (
                                <Link href={route('wikibex.show', pub.id)} key={pub.id} className="block group">
                                    <Card className="hover:border-bex-primary transition-all hover:shadow-md h-full bg-white dark:bg-zinc-900">
                                        <CardContent className="p-6">
                                            <div className="flex justify-between items-start">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        {pub.code && (
                                                            <Badge variant="outline" className="font-mono text-xs bg-gray-50">
                                                                {pub.code}
                                                            </Badge>
                                                        )}
                                                        <span className="text-xs text-gray-500 flex items-center">
                                                            <Calendar className="h-3 w-3 mr-1" />
                                                            {new Date(pub.updated_at).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-bex-primary transition-colors mb-2">
                                                        {pub.title}
                                                    </h3>
                                                    <p className="text-gray-600 dark:text-gray-400 line-clamp-2 text-sm mb-4">
                                                        {pub.excerpt || 'Sin descripción disponible.'}
                                                    </p>
                                                    
                                                    {pub.tags && (
                                                        <div className="flex gap-2 flex-wrap mt-3">
                                                            {pub.tags.map((tag: string, i: number) => (
                                                                <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                                    #{tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}

                                                    <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100 text-xs text-gray-500">
                                                        <span className="inline-flex items-center gap-1">
                                                            <Heart className="h-3.5 w-3.5 text-[#F05A28]" />
                                                            {pub.likes_count ?? 0}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1">
                                                            <MessageSquare className="h-3.5 w-3.5 text-gray-400" />
                                                            {pub.comments_count ?? 0}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="ml-4 flex-shrink-0 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <ArrowRight className="h-6 w-6 text-bex-primary" />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                ) : (
                    /* Default View (Latest / Recommended) */
                    <div>
                        <div className="flex items-center justify-between mb-8 border-b pb-4">
                            <h2 className="text-2xl font-bold text-gray-900">Últimas Publicaciones</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {latestPublications.map((pub: any) => (
                                <Link href={route('wikibex.show', pub.id)} key={pub.id} className="group">
                                    <Card className="h-full hover:border-bex-primary hover:shadow-lg transition-all flex flex-col">
                                        <CardHeader className="pb-3 border-b border-gray-50 bg-gray-50/50 rounded-t-xl">
                                            <div className="flex justify-between items-center mb-1">
                                                {pub.code ? (
                                                    <Badge variant="outline" className="font-mono text-[10px] bg-white">
                                                        {pub.code}
                                                    </Badge>
                                                ) : (
                                                    <span className="text-[10px]"></span>
                                                )}
                                                <span className="text-xs text-gray-400">
                                                    {new Date(pub.updated_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <CardTitle className="text-lg leading-tight group-hover:text-bex-primary transition-colors">
                                                {pub.title}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-4 flex-1 flex flex-col justify-between">
                                            <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                                                {pub.excerpt || 'Haz clic para leer el contenido completo de esta publicación...'}
                                            </p>
                                            
                                            <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-sm">
                                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                                    <span className="inline-flex items-center gap-1">
                                                        <Heart className="h-3.5 w-3.5 text-[#F05A28]" />
                                                        {pub.likes_count ?? 0}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1">
                                                        <MessageSquare className="h-3.5 w-3.5 text-gray-400" />
                                                        {pub.comments_count ?? 0}
                                                    </span>
                                                </div>
                                                <div className="flex items-center font-medium text-bex-primary">
                                                    <span>Leer más</span>
                                                    <ArrowRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}

                            {latestPublications.length === 0 && (
                                <div className="col-span-full text-center py-16">
                                    <FileText className="mx-auto h-16 w-16 text-gray-200 mb-4" />
                                    <p className="text-xl font-medium text-gray-500">No hay publicaciones disponibles.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </BexLayout>
    );
}
