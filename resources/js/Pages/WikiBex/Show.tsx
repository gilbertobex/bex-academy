import { Head, Link } from '@inertiajs/react';
import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import { ArrowLeft, Calendar, User, Tag, AlertTriangle } from 'lucide-react';
import { Badge } from '@/Components/ui/badge';

export default function Show({ auth, publication }: PageProps<{ publication: any }>) {

    const renderBlock = (block: any) => {
        switch (block.type) {
            case 'text':
                return (
                    <div 
                        className="prose prose-lg dark:prose-invert max-w-none text-gray-800 leading-relaxed mb-6" 
                        dangerouslySetInnerHTML={{ __html: block.content.replace(/\n/g, '<br />') }} 
                    />
                );
            case 'rich_text':
            case 'table':
                return (
                    <div 
                        className="prose prose-lg dark:prose-invert max-w-none text-gray-800 leading-relaxed mb-6" 
                        dangerouslySetInnerHTML={{ __html: block.content }} 
                    />
                );
            case 'heading':
                return (
                    <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4 pb-2 border-b">
                        {block.content}
                    </h2>
                );
            case 'heading3':
                return (
                    <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-3">
                        {block.content}
                    </h3>
                );
            case 'heading4':
                return (
                    <h4 className="text-xl font-bold text-gray-700 mt-6 mb-2">
                        {block.content}
                    </h4>
                );
            case 'video':
                return (
                    <div className="my-8 rounded-xl overflow-hidden shadow-lg bg-black aspect-video max-w-4xl mx-auto">
                        <iframe 
                            src={block.content} 
                            className="w-full h-full border-0" 
                            allowFullScreen 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        ></iframe>
                    </div>
                );
            case 'image':
                return (
                    <div className="my-8 flex justify-center">
                        <img 
                            src={block.content} 
                            alt="WikiBEX Image" 
                            className="rounded-lg shadow-md max-w-full h-auto max-h-[600px] object-contain" 
                        />
                    </div>
                );
            case 'warning':
                return (
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg my-6 shadow-sm">
                        <div className="flex items-start">
                            <AlertTriangle className="h-6 w-6 text-amber-500 mt-0.5 flex-shrink-0" />
                            <div className="ml-4">
                                <h4 className="text-sm font-bold text-amber-800 uppercase tracking-wider mb-1">Importante</h4>
                                <div className="text-amber-900 prose max-w-none" dangerouslySetInnerHTML={{ __html: block.content.replace(/\n/g, '<br />') }}></div>
                            </div>
                        </div>
                    </div>
                );
            case 'list':
                const items = block.content.split('\n').filter((i: string) => i.trim());
                return (
                    <div className="prose prose-lg dark:prose-invert max-w-none text-gray-800 leading-relaxed mb-6">
                        <ul>
                            {items.map((item: string, idx: number) => (
                                <li key={idx}>{item.replace(/^- /, '').replace(/^\d+\.\s*/, '')}</li>
                            ))}
                        </ul>
                    </div>
                );
            case 'ordered_list':
                const orderedItems = block.content.split('\n').filter((i: string) => i.trim());
                return (
                    <div className="prose prose-lg dark:prose-invert max-w-none text-gray-800 leading-relaxed mb-6">
                        <ol>
                            {orderedItems.map((item: string, idx: number) => (
                                <li key={idx}>{item.replace(/^- /, '').replace(/^\d+\.\s*/, '')}</li>
                            ))}
                        </ol>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <BexLayout user={auth.user}>
            <Head title={publication.title} />

            <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                
                <Link href={route('wikibex.index')} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-bex-primary mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-1" /> Volver a Búsqueda
                </Link>

                <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    
                    <header className="px-8 py-10 border-b border-gray-100 bg-gray-50/50">
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            {publication.code && (
                                <Badge variant="outline" className="font-mono bg-white text-gray-700 shadow-sm px-3 py-1 text-sm border-gray-200">
                                    {publication.code}
                                </Badge>
                            )}
                            <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="h-4 w-4 mr-1.5" />
                                {new Date(publication.updated_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </div>
                            {publication.author && (
                                <div className="flex items-center text-sm text-gray-500 ml-4 border-l pl-4 border-gray-300">
                                    <User className="h-4 w-4 mr-1.5" />
                                    {publication.author.name} {publication.author.last_name}
                                </div>
                            )}
                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                            {publication.title}
                        </h1>

                        {publication.tags && publication.tags.length > 0 && (
                            <div className="flex items-center gap-2 flex-wrap mt-4">
                                <Tag className="h-4 w-4 text-gray-400" />
                                {publication.tags.map((tag: string, idx: number) => (
                                    <span key={idx} className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-blue-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </header>

                    <div className="p-8 md:p-12">
                        {publication.blocks && publication.blocks.length > 0 ? (
                            <div className="wiki-content">
                                {publication.blocks.map((block: any) => (
                                    <div key={block.id}>
                                        {renderBlock(block)}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500 italic">Esta publicación aún no tiene contenido.</p>
                            </div>
                        )}
                    </div>

                </article>
            </div>
        </BexLayout>
    );
}
