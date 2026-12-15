import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import WikiSearch from '@/Components/WikiSearch';
import { Book, Folder, FileText, ChevronRight, Hash } from 'lucide-react';

export default function SpaceShow({ auth, space }: PageProps<{ space: any }>) {
    return (
        <BexLayout user={auth.user}>
            <Head title={`Wiki - ${space.name}`} />

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 py-6">
                
                {/* Header */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-bl-full -z-10 opacity-70"></div>
                    
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-6">
                        <Link href={route('wiki.index')} className="hover:text-bex-primary transition-colors flex items-center gap-1">
                            <Book className="h-4 w-4" /> Inicio Wiki
                        </Link>
                        <ChevronRight className="h-4 w-4 text-gray-300" />
                        <span className="text-gray-900">{space.name}</span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-start gap-5">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-bex-primary to-blue-600 text-white flex items-center justify-center shadow-lg flex-shrink-0">
                                {space.icon ? (
                                    <span className="text-3xl" dangerouslySetInnerHTML={{ __html: space.icon }}></span>
                                ) : (
                                    <Book className="h-8 w-8" />
                                )}
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-gray-900">{space.name}</h1>
                                <p className="text-gray-500 mt-2 max-w-2xl text-lg leading-relaxed">{space.description}</p>
                            </div>
                        </div>
                        <div className="w-full md:w-auto md:min-w-[300px]">
                            <WikiSearch />
                        </div>
                    </div>
                </div>

                {/* Categories & Articles */}
                <div className="max-w-5xl mx-auto">
                    {space.categories && space.categories.length > 0 ? (
                        <div className="space-y-6">
                            {space.categories.map((category: any) => (
                                <div key={category.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                    <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                                        <Folder className="h-5 w-5 text-bex-primary" />
                                        <h2 className="text-xl font-bold text-gray-900">{category.name}</h2>
                                    </div>
                                    <div className="p-2">
                                        {category.articles && category.articles.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-4">
                                                {category.articles.map((article: any) => (
                                                    <Link 
                                                        key={article.id}
                                                        href={route('wiki.article.show', article.slug)}
                                                        className="flex items-start gap-4 p-4 rounded-xl hover:bg-blue-50/50 hover:text-bex-primary transition-all group border border-transparent hover:border-blue-100"
                                                    >
                                                        <div className="mt-0.5 text-gray-400 group-hover:text-bex-primary transition-colors">
                                                            <FileText className="h-5 w-5" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-bold text-gray-900 group-hover:text-bex-primary transition-colors">
                                                                {article.title}
                                                            </h3>
                                                            {/* We can show snippet if content exists, but for now just title and meta */}
                                                            <div className="flex items-center gap-3 mt-2 text-xs font-medium text-gray-400">
                                                                <span className="flex items-center gap-1">
                                                                    <Book className="h-3 w-3" /> {article.views_count || 0} vistas
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="p-8 text-center text-gray-500">
                                                Esta categoría aún no tiene artículos publicados.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center p-16 bg-white rounded-3xl border border-dashed border-gray-200">
                            <Hash className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900">Este espacio está en construcción</h3>
                            <p className="text-gray-500 mt-2 max-w-md mx-auto">
                                Aún no se han configurado categorías para este espacio, por lo que no hay artículos disponibles.
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </BexLayout>
    );
}
