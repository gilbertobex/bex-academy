import { Head, Link, router, useForm } from '@inertiajs/react';
import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import {
    ArrowLeft,
    Calendar,
    User,
    Tag,
    AlertTriangle,
    Heart,
    MessageSquare,
    Send,
    Trash2,
    Loader2,
} from 'lucide-react';
import { Badge } from '@/Components/ui/badge';
import axios from 'axios';
import { FormEventHandler, useState } from 'react';

interface WikiComment {
    id: number;
    body: string;
    created_at: string;
    user: {
        id: number;
        name: string;
        last_name?: string | null;
    } | null;
    can_delete: boolean;
}

interface ShowProps extends PageProps {
    publication: any;
    isLiked: boolean;
    likesCount: number;
    comments: WikiComment[];
}

export default function Show({
    auth,
    publication,
    isLiked: initialIsLiked,
    likesCount: initialLikesCount,
    comments,
}: ShowProps) {
    const [liked, setLiked] = useState<boolean>(initialIsLiked);
    const [likesCount, setLikesCount] = useState<number>(initialLikesCount);
    const [isTogglingLike, setIsTogglingLike] = useState<boolean>(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        body: '',
    });

    const handleToggleLike = async () => {
        if (isTogglingLike) return;

        const prevLiked = liked;
        const prevCount = likesCount;

        // Optimistic update
        setLiked(!prevLiked);
        setLikesCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);
        setIsTogglingLike(true);

        try {
            const response = await axios.post(route('wikibex.like', publication.id));
            setLiked(Boolean(response.data.liked));
            setLikesCount(Number(response.data.likes_count));
        } catch (error) {
            // Rollback on failure
            setLiked(prevLiked);
            setLikesCount(prevCount);
            console.error('Error toggling like:', error);
        } finally {
            setIsTogglingLike(false);
        }
    };

    const handleCommentSubmit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('wikibex.comments.store', publication.id), {
            preserveScroll: true,
            onSuccess: () => reset('body'),
        });
    };

    const handleDeleteComment = (commentId: number) => {
        if (!window.confirm('¿Seguro que deseas eliminar este comentario?')) {
            return;
        }

        setDeletingId(commentId);
        router.delete(route('wikibex.comments.destroy', [publication.id, commentId]), {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    const getInitials = (name?: string, lastName?: string | null) => {
        const first = name?.trim().charAt(0) ?? '';
        const second = lastName?.trim().charAt(0) ?? '';
        return (first + second || 'U').toUpperCase();
    };

    const formatCommentDate = (isoDate: string) => {
        return new Date(isoDate).toLocaleString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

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
                                <h4 className="text-sm font-bold text-amber-800 uppercase tracking-wider mb-1">
                                    Importante
                                </h4>
                                <div
                                    className="text-amber-900 prose max-w-none"
                                    dangerouslySetInnerHTML={{
                                        __html: block.content.replace(/\n/g, '<br />'),
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                );
            case 'list': {
                const items = block.content.split('\n').filter((i: string) => i.trim());
                return (
                    <div className="prose prose-lg dark:prose-invert max-w-none text-gray-800 leading-relaxed mb-6">
                        <ul>
                            {items.map((item: string, idx: number) => (
                                <li key={idx}>
                                    {item.replace(/^- /, '').replace(/^\d+\.\s*/, '')}
                                </li>
                            ))}
                        </ul>
                    </div>
                );
            }
            case 'ordered_list': {
                const orderedItems = block.content.split('\n').filter((i: string) => i.trim());
                return (
                    <div className="prose prose-lg dark:prose-invert max-w-none text-gray-800 leading-relaxed mb-6">
                        <ol>
                            {orderedItems.map((item: string, idx: number) => (
                                <li key={idx}>
                                    {item.replace(/^- /, '').replace(/^\d+\.\s*/, '')}
                                </li>
                            ))}
                        </ol>
                    </div>
                );
            }
            default:
                return null;
        }
    };

    return (
        <BexLayout user={auth.user}>
            <Head title={publication.title} />

            <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <Link
                    href={route('wikibex.index')}
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-bex-primary mb-8 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4 mr-1" /> Volver a Búsqueda
                </Link>

                <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <header className="px-8 py-10 border-b border-gray-100 bg-gray-50/50">
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            {publication.code && (
                                <Badge
                                    variant="outline"
                                    className="font-mono bg-white text-gray-700 shadow-sm px-3 py-1 text-sm border-gray-200"
                                >
                                    {publication.code}
                                </Badge>
                            )}
                            <div className="flex items-center text-sm text-gray-500">
                                <Calendar className="h-4 w-4 mr-1.5" />
                                {new Date(publication.updated_at).toLocaleDateString('es-ES', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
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
                                    <span
                                        key={idx}
                                        className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-md border border-blue-100"
                                    >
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
                                    <div key={block.id}>{renderBlock(block)}</div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500 italic">
                                    Esta publicación aún no tiene contenido.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Article Footer: Likes & Comments Bar */}
                    <footer className="px-8 py-5 bg-gray-50/70 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={handleToggleLike}
                                disabled={isTogglingLike}
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 active:scale-95 ${
                                    liked
                                        ? 'bg-[#F05A28]/10 border-[#F05A28]/30 text-[#F05A28] shadow-sm'
                                        : 'bg-white border-gray-200 text-gray-600 hover:border-[#F05A28]/40 hover:text-[#F05A28]'
                                }`}
                            >
                                <Heart
                                    className={`h-4 w-4 transition-transform duration-200 ${
                                        liked ? 'fill-[#F05A28] text-[#F05A28] scale-110' : ''
                                    }`}
                                />
                                <span>{liked ? 'Te gusta' : 'Me gusta'}</span>
                                <span
                                    className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
                                        liked
                                            ? 'bg-[#F05A28] text-white'
                                            : 'bg-gray-100 text-gray-600'
                                    }`}
                                >
                                    {likesCount}
                                </span>
                            </button>

                            <a
                                href="#comentarios"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900 transition-colors"
                            >
                                <MessageSquare className="h-4 w-4" />
                                <span>
                                    {comments.length}{' '}
                                    {comments.length === 1 ? 'comentario' : 'comentarios'}
                                </span>
                            </a>
                        </div>

                        <p className="text-xs text-gray-400">
                            ¿Te resultó útil este artículo? Déjanos tu reacción o comentario.
                        </p>
                    </footer>
                </article>

                {/* Comments Section */}
                <section
                    id="comentarios"
                    className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8"
                >
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2.5">
                            <MessageSquare className="h-5 w-5 text-bex-primary" />
                            Comentarios ({comments.length})
                        </h2>
                    </div>

                    {/* New Comment Form */}
                    <form onSubmit={handleCommentSubmit} className="mb-8">
                        <div className="flex items-start gap-3 sm:gap-4">
                            <div className="h-10 w-10 rounded-full bg-[#F05A28]/10 text-[#F05A28] font-bold text-sm flex items-center justify-center shrink-0 border border-[#F05A28]/20">
                                {getInitials(auth.user.name, (auth.user as any).last_name)}
                            </div>

                            <div className="flex-1">
                                <textarea
                                    rows={3}
                                    value={data.body}
                                    onChange={(e) => setData('body', e.target.value)}
                                    maxLength={2000}
                                    placeholder="Escribe un comentario, duda o aporte sobre este artículo..."
                                    className="w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-bex-primary focus:bg-white focus:ring-4 focus:ring-bex-primary/10 transition-all resize-y"
                                />

                                {errors.body && (
                                    <p className="mt-1.5 text-sm text-red-500">{errors.body}</p>
                                )}

                                <div className="mt-3 flex items-center justify-between">
                                    <span className="text-xs text-gray-400">
                                        {data.body.length}/2000 caracteres
                                    </span>

                                    <button
                                        type="submit"
                                        disabled={processing || data.body.trim().length < 2}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F05A28] hover:bg-[#E04B1A] text-white text-sm font-semibold shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {processing ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Publicando...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="h-4 w-4" />
                                                Publicar comentario
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>

                    {/* Comments List */}
                    {comments.length > 0 ? (
                        <div className="space-y-5">
                            {comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="flex items-start gap-3 sm:gap-4 p-4 rounded-xl bg-gray-50/70 border border-gray-100"
                                >
                                    <div className="h-9 w-9 rounded-full bg-gray-200 text-gray-700 font-semibold text-xs flex items-center justify-center shrink-0">
                                        {getInitials(comment.user?.name, comment.user?.last_name)}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                                <span className="text-sm font-semibold text-gray-900">
                                                    {comment.user
                                                        ? `${comment.user.name} ${comment.user.last_name ?? ''}`.trim()
                                                        : 'Usuario'}
                                                </span>
                                                <span className="text-xs text-gray-400">
                                                    · {formatCommentDate(comment.created_at)}
                                                </span>
                                            </div>

                                            {comment.can_delete && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteComment(comment.id)}
                                                    disabled={deletingId === comment.id}
                                                    title="Eliminar comentario"
                                                    className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
                                                >
                                                    {deletingId === comment.id ? (
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                    ) : (
                                                        <Trash2 className="h-4 w-4" />
                                                    )}
                                                </button>
                                            )}
                                        </div>

                                        <p className="text-sm text-gray-700 whitespace-pre-line break-words leading-relaxed">
                                            {comment.body}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 px-4 rounded-xl border border-dashed border-gray-200 bg-gray-50/40">
                            <MessageSquare className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                            <p className="text-sm font-medium text-gray-500">
                                Aún no hay comentarios en este artículo.
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                                ¡Sé el primero en compartir tu opinión o hacer una consulta!
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </BexLayout>
    );
}
