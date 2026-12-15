import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Book, ChevronRight, Hash, Clock, Eye, Link as LinkIcon, User } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function ArticleShow({ auth, article }: PageProps<{ article: any }>) {
    return (
        <BexLayout user={auth.user}>
            <Head title={`Wiki - ${article.title}`} />

            <div className="max-w-7xl mx-auto py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-8 overflow-x-auto pb-2">
                    <Link href={route('wiki.index')} className="hover:text-bex-primary transition-colors flex items-center gap-1 whitespace-nowrap flex-shrink-0">
                        <Book className="h-4 w-4" /> Inicio Wiki
                    </Link>
                    <ChevronRight className="h-4 w-4 text-gray-300 flex-shrink-0" />
                    <Link href={route('wiki.space.show', article.category.space.slug)} className="hover:text-bex-primary transition-colors truncate max-w-[100px] sm:max-w-[150px] md:max-w-xs block">
                        {article.category.space.name}
                    </Link>
                    <ChevronRight className="h-4 w-4 text-gray-300 flex-shrink-0" />
                    <span className="text-gray-400 truncate max-w-[100px] sm:max-w-[150px] md:max-w-xs block">{article.category.name}</span>
                    <ChevronRight className="h-4 w-4 text-gray-300 flex-shrink-0" />
                    <span className="text-gray-900 font-bold truncate max-w-[150px] sm:max-w-[200px] md:max-w-md block">{article.title}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
                    {/* Main Article Content */}
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-w-0">
                        
                        {/* Article Header */}
                        <div className="p-8 md:p-12 border-b border-gray-100 bg-gray-50/50">
                            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                                {article.title}
                            </h1>
                            
                            <div className="flex flex-wrap items-center gap-y-3 gap-x-6 mt-6 text-sm text-gray-500 font-medium">
                                {article.author && (
                                    <div className="flex items-center gap-2">
                                        <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                                            {article.author.name.charAt(0)}
                                        </div>
                                        <span>{article.author.name} {article.author.last_name}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-2" title="Última actualización">
                                    <Clock className="h-4 w-4 text-gray-400" />
                                    <span>
                                        Actualizado el {format(new Date(article.last_updated_at || article.updated_at), "d 'de' MMMM, yyyy", { locale: es })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Eye className="h-4 w-4 text-gray-400" />
                                    <span>{article.views_count} vistas</span>
                                </div>
                            </div>
                        </div>

                        {/* Prose Content */}
                        <div className="p-8 md:p-12">
                            <div 
                                className="prose prose-blue prose-lg max-w-none text-gray-700 
                                           prose-headings:text-gray-900 prose-headings:font-bold 
                                           prose-h1:hidden
                                           prose-a:text-bex-primary prose-a:no-underline hover:prose-a:underline
                                           prose-img:rounded-2xl prose-img:shadow-sm"
                                dangerouslySetInnerHTML={{ __html: article.content || '<p class="text-gray-400 italic">Este artículo no tiene contenido aún.</p>' }}
                            >
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6 sticky top-6">
                        
                        {/* Tags */}
                        {article.tags && article.tags.length > 0 && (
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <Hash className="h-4 w-4 text-gray-400" /> Etiquetas
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {article.tags.map((tag: any) => (
                                        <span key={tag.id} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-default">
                                            {tag.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Related Articles */}
                        {article.related_articles && article.related_articles.length > 0 && (
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <LinkIcon className="h-4 w-4 text-gray-400" /> Artículos Relacionados
                                </h3>
                                <ul className="space-y-3">
                                    {article.related_articles.map((related: any) => (
                                        <li key={related.id}>
                                            <Link 
                                                href={route('wiki.article.show', related.slug)}
                                                className="text-sm text-gray-600 hover:text-bex-primary font-medium flex items-start gap-2 group"
                                            >
                                                <ChevronRight className="h-4 w-4 text-gray-300 mt-0.5 group-hover:text-bex-primary transition-colors flex-shrink-0" />
                                                <span className="line-clamp-2">{related.title}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        
                        {/* Space Context */}
                        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                            <h3 className="text-sm font-bold text-blue-900 mb-2">Acerca del Espacio</h3>
                            <p className="text-sm text-blue-800/80 mb-4">{article.category.space.description}</p>
                            <Link 
                                href={route('wiki.space.show', article.category.space.slug)}
                                className="text-sm font-bold text-bex-primary hover:text-blue-800 transition-colors flex items-center gap-1"
                            >
                                Ver todos los artículos <ChevronRight className="h-4 w-4" />
                            </Link>
                        </div>

                    </div>
                </div>

            </div>
        </BexLayout>
    );
}
