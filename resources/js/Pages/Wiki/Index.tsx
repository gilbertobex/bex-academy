import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import WikiSearch from '@/Components/WikiSearch';
import { Book, Shield, Folder, FileText, Globe } from 'lucide-react';

interface Space {
    id: number;
    name: string;
    slug: string;
    description: string;
    icon: string;
    is_private: boolean;
}

export default function Index({ auth, spaces }: PageProps<{ spaces: Space[] }>) {
    return (
        <BexLayout user={auth.user}>
            <Head title="Base de Conocimiento (Wiki)" />

            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 py-6">
                
                {/* Hero / Search Section */}
                <div className="text-center max-w-4xl mx-auto space-y-6">
                    <div className="inline-flex items-center justify-center p-3 bg-purple-100 rounded-2xl mb-2 shadow-sm">
                        <Book className="h-8 w-8 text-purple-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                        ¿Cómo podemos ayudarte hoy?
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Explora manuales, procesos, guías técnicas y políticas corporativas. Todo el conocimiento de BEX Academy a tu disposición.
                    </p>
                    
                    <div className="pt-6 relative z-50">
                        <WikiSearch />
                    </div>
                </div>

                {/* Spaces Grid */}
                <div className="pt-8 max-w-6xl mx-auto relative z-10">
                    <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                            <Folder className="h-6 w-6 text-bex-primary" />
                            Explorar Espacios
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {spaces.map(space => (
                            <Link 
                                key={space.id} 
                                href={route('wiki.space.show', space.slug)}
                                className="group bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-bex-primary/30 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-bl-full -z-10 opacity-50 group-hover:scale-110 transition-transform"></div>
                                
                                <div className="flex items-start justify-between mb-4">
                                    <div className="h-14 w-14 rounded-2xl bg-bex-primary/10 text-bex-primary flex items-center justify-center shadow-inner">
                                        {/* Use specific icon or fallback */}
                                        {space.icon ? (
                                            <span className="text-2xl" dangerouslySetInnerHTML={{ __html: space.icon }}></span>
                                        ) : (
                                            <Book className="h-7 w-7" />
                                        )}
                                    </div>
                                    {space.is_private ? (
                                        <div className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm border border-amber-100">
                                            <Shield className="h-3 w-3" /> Privado
                                        </div>
                                    ) : (
                                        <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm border border-emerald-100">
                                            <Globe className="h-3 w-3" /> Público
                                        </div>
                                    )}
                                </div>
                                
                                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-bex-primary transition-colors">
                                    {space.name}
                                </h3>
                                
                                <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
                                    {space.description || 'Sin descripción.'}
                                </p>
                            </Link>
                        ))}
                    </div>

                    {spaces.length === 0 && (
                        <div className="text-center p-16 bg-white rounded-3xl border border-dashed border-gray-200">
                            <Book className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900">No tienes acceso a ningún espacio</h3>
                            <p className="text-gray-500 mt-2 max-w-md mx-auto">
                                Actualmente no hay documentación pública o privada asignada a tu cuenta. Contacta con tu administrador.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </BexLayout>
    );
}
