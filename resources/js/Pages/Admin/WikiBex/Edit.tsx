import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import TipTapEditor from '@/Components/Wiki/TipTapEditor';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/Components/ui/card';
import { PlusCircle, Trash, ArrowLeft, GripVertical, FileText, PlaySquare, Edit as EditIcon, Heading, AlertTriangle, List, ListOrdered, Image as ImageIcon, Save, FileEdit, Table as TableIcon, Settings } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/Components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/Components/ui/dialog';

export default function Edit({ auth, publication }: PageProps<{ publication: any }>) {
    const [addingBlockType, setAddingBlockType] = useState<string | null>(null);
    const [blockToDelete, setBlockToDelete] = useState<number | null>(null);
    const [showingMetaDialog, setShowingMetaDialog] = useState(false);
    const { data, setData, post, put, processing, reset, errors, transform } = useForm({
        blockable_id: publication.id,
        blockable_type: 'App\\Models\\WikiPublication',
        type: '',
        content: '',
        image_file: null as File | null,
        video_file: null as File | null
    });

    transform((data) => ({
        ...data,
        blockable_id: publication.id,
        blockable_type: 'App\\Models\\WikiPublication'
    }));

    const [editingBlock, setEditingBlock] = useState<any>(null);

    // Formulario para metadata
    const metaForm = useForm({
        title: publication.title,
        code: publication.code || '',
        excerpt: publication.excerpt || '',
        tags: publication.tags ? publication.tags.join(', ') : '',
        status: publication.status,
        visibility: publication.visibility || 'INTERNAL',
    });

    const updateMeta = (e: React.FormEvent) => {
        e.preventDefault();
        metaForm.put(route('admin.wikibex.publications.update', publication.id));
    };

    const submitBlock = (e: React.FormEvent) => {
        e.preventDefault();
        
        console.log("Submitting block data:", data);

        const options = {
            onSuccess: () => {
                console.log("Block saved successfully");
                setAddingBlockType(null);
                setEditingBlock(null);
                reset('type', 'content', 'image_file', 'video_file');
            },
            onError: (err: any) => {
                console.error("Error saving block:", err);
            }
        };

        if (editingBlock) {
            put(route('admin.content-blocks.update', editingBlock.id), options);
        } else {
            post(route('admin.content-blocks.store'), options);
        }
    };

    const handleEdit = (block: any) => {
        setEditingBlock(block);
        setAddingBlockType(block.type);
        setData({
            blockable_id: publication.id,
            blockable_type: 'App\\Models\\WikiPublication',
            type: block.type,
            content: block.content,
            image_file: null,
            video_file: null
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const moveBlock = (index: number, direction: 'up' | 'down') => {
        const blocks = [...publication.blocks];
        if (direction === 'up' && index > 0) {
            const temp = blocks[index - 1];
            blocks[index - 1] = blocks[index];
            blocks[index] = temp;
        } else if (direction === 'down' && index < blocks.length - 1) {
            const temp = blocks[index + 1];
            blocks[index + 1] = blocks[index];
            blocks[index] = temp;
        } else {
            return;
        }

        // Reasignar orden
        const reordered = blocks.map((b, idx) => ({ id: b.id, order: idx + 1 }));
        router.post(route('admin.content-blocks.reorder'), { blocks: reordered });
    };

    const handleTypeChange = (newType: string) => {
        // If switching from a plain text block to rich_text, convert newlines to paragraphs
        if (newType === 'rich_text' && ['text', 'list', 'ordered_list', 'warning'].includes(data.type)) {
            if (data.content && !data.content.includes('<p>')) {
                const paragraphs = data.content.split('\n').filter((p: string) => p.trim() !== '').map((p: string) => `<p>${p}</p>`).join('');
                setData(prev => ({...prev, type: newType, content: paragraphs}));
                setAddingBlockType(newType);
                return;
            }
        }
        
        // If they select table and it's empty, give them a starting 3x3 table
        if (newType === 'table' && !data.content) {
            setData(prev => ({
                ...prev, 
                type: newType, 
                content: '<table style="width: 100%;"><tbody><tr><th>Encabezado 1</th><th>Encabezado 2</th><th>Encabezado 3</th></tr><tr><td><p></p></td><td><p></p></td><td><p></p></td></tr><tr><td><p></p></td><td><p></p></td><td><p></p></td></tr></tbody></table>'
            }));
            setAddingBlockType(newType);
            return;
        }

        setAddingBlockType(newType);
        setData('type', newType);
    };

    const renderBlockContent = (block: any) => {
        switch (block.type) {
            case 'text':
                return <div className="prose dark:prose-invert max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: block.content.replace(/\n/g, '<br />') }} />;
            case 'rich_text':
            case 'table':
                return <div className="prose dark:prose-invert max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: block.content }} />;
            case 'heading':
                return <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">{block.content}</h2>;
            case 'heading3':
                return <h3 className="text-xl font-bold text-gray-800 pb-1">{block.content}</h3>;
            case 'heading4':
                return <h4 className="text-lg font-bold text-gray-700">{block.content}</h4>;
            case 'video':
                const isYouTube = block.content.includes('youtube.com') || block.content.includes('youtu.be');
                
                if (isYouTube) {
                    let videoId = '';
                    if (block.content.includes('youtu.be/')) {
                        videoId = block.content.split('youtu.be/')[1].split('?')[0];
                    } else if (block.content.includes('youtube.com/watch')) {
                        videoId = new URLSearchParams(block.content.split('?')[1]).get('v') || '';
                    }
                    
                    return (
                        <div className="aspect-video bg-black rounded-md overflow-hidden relative group flex items-center justify-center shadow-inner">
                            {videoId ? (
                                <iframe 
                                    className="absolute inset-0 w-full h-full"
                                    src={`https://www.youtube.com/embed/${videoId}`} 
                                    title="YouTube video player" 
                                    frameBorder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <span className="text-white opacity-50">URL de YouTube inválida</span>
                            )}
                        </div>
                    );
                } else {
                    return (
                        <div className="aspect-video bg-black rounded-md overflow-hidden relative group flex items-center justify-center shadow-inner">
                            <video 
                                src={block.content} 
                                controls 
                                className="w-full h-full object-contain"
                            >
                                Tu navegador no soporta la reproducción de videos.
                            </video>
                        </div>
                    );
                }
            case 'image':
                return (
                    <div className="rounded-md overflow-hidden bg-gray-100 flex items-center justify-center min-h-[200px]">
                        <img src={block.content} alt="Block image" className="max-w-full h-auto object-contain max-h-[400px]" />
                    </div>
                );
            case 'warning':
                return (
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-md">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <AlertTriangle className="h-5 w-5 text-amber-500" />
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-amber-700">{block.content}</p>
                            </div>
                        </div>
                    </div>
                );
            case 'list':
                const items = block.content.split('\n').filter((i: string) => i.trim());
                return (
                    <div className="prose dark:prose-invert max-w-none text-gray-800">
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
                    <div className="prose dark:prose-invert max-w-none text-gray-800">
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

    const getBlockIcon = (type: string) => {
        switch(type) {
            case 'text': return <FileText className="h-4 w-4 mr-2" />;
            case 'rich_text': return <FileEdit className="h-4 w-4 mr-2" />;
            case 'heading': return <Heading className="h-4 w-4 mr-2" />;
            case 'heading3': return <Heading className="h-4 w-4 mr-2" />;
            case 'heading4': return <Heading className="h-4 w-4 mr-2" />;
            case 'video': return <PlaySquare className="h-4 w-4 mr-2" />;
            case 'image': return <ImageIcon className="h-4 w-4 mr-2" />;
            case 'warning': return <AlertTriangle className="h-4 w-4 mr-2" />;
            case 'list': return <List className="h-4 w-4 mr-2" />;
            case 'ordered_list': return <ListOrdered className="h-4 w-4 mr-2" />;
            case 'table': return <TableIcon className="h-4 w-4 mr-2" />;
            default: return <FileText className="h-4 w-4 mr-2" />;
        }
    };

    return (
        <BexLayout user={auth.user} header={
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-4">
                    <Link href={route('admin.wikibex.publications.index')} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </Link>
                    <h2 
                        className="text-2xl font-bold text-bex-primary truncate max-w-xl cursor-pointer hover:underline" 
                        onClick={() => setShowingMetaDialog(true)} 
                        title="Editar título y metadatos"
                    >
                        {publication.title}
                    </h2>
                    {publication.code && <Badge variant="outline" className="font-mono">{publication.code}</Badge>}
                    <button onClick={() => setShowingMetaDialog(true)} className="p-1.5 text-gray-400 hover:text-bex-primary transition-colors bg-white rounded-md shadow-sm border" title="Editar Metadatos">
                        <Settings className="h-4 w-4" />
                    </button>
                </div>
                <div className="flex items-center gap-2">
                    <select 
                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-bex-primary focus:ring-bex-primary py-1.5"
                        value={metaForm.data.status}
                        onChange={e => metaForm.setData('status', e.target.value)}
                    >
                        <option value="DRAFT">Borrador</option>
                        <option value="PUBLISHED">Publicado</option>
                        <option value="ARCHIVED">Archivado</option>
                    </select>
                    <select 
                        className="rounded-md border-gray-300 text-sm shadow-sm focus:border-bex-primary focus:ring-bex-primary py-1.5"
                        value={metaForm.data.visibility}
                        onChange={e => metaForm.setData('visibility', e.target.value)}
                    >
                        <option value="INTERNAL">Interno</option>
                        <option value="PUBLIC">Público</option>
                    </select>
                    <Button onClick={updateMeta} disabled={metaForm.processing} className="bg-bex-primary hover:bg-blue-800" size="sm">
                        <Save className="h-4 w-4 mr-2" /> Guardar Metadatos
                    </Button>
                </div>
            </div>
        }>
            <Head title={`Editar: ${publication.title}`} />

            <div className="max-w-4xl mx-auto space-y-6 py-6">
                
                {/* Editor Area */}
                <div className="flex justify-between items-center bg-white dark:bg-zinc-900 p-4 rounded-lg border shadow-sm">
                    <div>
                        <h3 className="font-medium text-gray-900 dark:text-gray-100">Editor Visual por Bloques</h3>
                        <p className="text-sm text-gray-500">Agrega bloques para construir tu documento.</p>
                    </div>
                    
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="border-bex-primary text-bex-primary hover:bg-blue-50">
                                <PlusCircle className="h-4 w-4 mr-2" /> Agregar Bloque
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuItem onClick={() => handleTypeChange('heading')} className="cursor-pointer">
                                <Heading className="h-4 w-4 mr-2" /> Título Principal (H2)
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('heading3')} className="cursor-pointer">
                                <Heading className="h-4 w-4 mr-2 ml-2" /> Subtítulo (H3)
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('heading4')} className="cursor-pointer">
                                <Heading className="h-4 w-4 mr-2 ml-4" /> Subtítulo Menor (H4)
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('text')} className="cursor-pointer">
                                <FileText className="h-4 w-4 mr-2" /> Párrafo de Texto
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('rich_text')} className="cursor-pointer">
                                <FileEdit className="h-4 w-4 mr-2" /> Editor Enriquecido (Avanzado)
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('list')} className="cursor-pointer">
                                <List className="h-4 w-4 mr-2" /> Lista con Viñetas
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('ordered_list')} className="cursor-pointer">
                                <ListOrdered className="h-4 w-4 mr-2" /> Lista Numerada
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleTypeChange('table')} className="cursor-pointer">
                                <TableIcon className="h-4 w-4 mr-2" /> Tabla de Datos
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleTypeChange('image')} className="cursor-pointer">
                                <ImageIcon className="h-4 w-4 mr-2" /> Imagen
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleTypeChange('video')} className="cursor-pointer">
                                <PlaySquare className="h-4 w-4 mr-2" /> Video
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleTypeChange('warning')} className="cursor-pointer">
                                <AlertTriangle className="h-4 w-4 mr-2 text-amber-500" /> Advertencia
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {addingBlockType && (
                    <Card className="border-bex-primary shadow-md ring-2 ring-bex-primary/20">
                        <CardHeader className="bg-blue-50 dark:bg-blue-900/20 border-b pb-4">
                            <CardTitle className="text-md flex items-center text-bex-primary">
                                {getBlockIcon(addingBlockType)}
                                {editingBlock ? 'Editar ' : 'Nuevo '} 
                                {addingBlockType.charAt(0).toUpperCase() + addingBlockType.slice(1)}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            {Object.keys(errors).length > 0 && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                                    <p className="text-sm text-red-600 font-medium">Por favor corrige los siguientes errores:</p>
                                    <ul className="list-disc pl-5 mt-1 text-sm text-red-500">
                                        {Object.entries(errors).map(([key, err]) => (
                                            <li key={key}>{key}: {err}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            <form onSubmit={submitBlock} className="space-y-4">
                                
                                {['text', 'warning'].includes(addingBlockType) && (
                                    <div>
                                        <textarea 
                                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary min-h-[150px] p-3 text-sm" 
                                            placeholder="Escribe el contenido aquí..."
                                            value={data.content}
                                            onChange={e => setData('content', e.target.value)}
                                            required
                                        />
                                        {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                                    </div>
                                )}

                                {['rich_text', 'table'].includes(addingBlockType) && (
                                    <div>
                                        <TipTapEditor 
                                            value={data.content || ''} 
                                            onChange={(val) => setData('content', val)} 
                                            placeholder="Escribe tu contenido aquí. Puedes usar negritas, listas, subtítulos..."
                                        />
                                        {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                                    </div>
                                )}
                                
                                {['heading', 'heading3', 'heading4'].includes(addingBlockType) && (
                                    <div>
                                        <input 
                                            type="text"
                                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary px-3 py-2" 
                                            placeholder="Escribe el título..."
                                            value={data.content}
                                            onChange={e => setData('content', e.target.value)}
                                            required
                                        />
                                        {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                                    </div>
                                )}

                                {addingBlockType === 'video' && (
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Subir video desde tu PC (Máximo 50MB)</label>
                                            <input 
                                                type="file"
                                                accept="video/mp4,video/webm,video/ogg"
                                                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-bex-primary hover:file:bg-blue-100"
                                                onChange={e => setData('video_file', e.target.files ? e.target.files[0] : null)}
                                            />
                                            {errors.video_file && <p className="text-sm text-red-500 mt-1">{errors.video_file}</p>}
                                        </div>
                                        <div className="relative flex items-center py-2">
                                            <div className="flex-grow border-t border-gray-200"></div>
                                            <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">O pega un link (ej. YouTube, MP4)</span>
                                            <div className="flex-grow border-t border-gray-200"></div>
                                        </div>
                                        <div>
                                            <input 
                                                type="url"
                                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary px-3 py-2" 
                                                placeholder="https://youtube.com/watch?v=... o https://ejemplo.com/video.mp4"
                                                value={data.content}
                                                onChange={e => setData('content', e.target.value)}
                                                required={!data.video_file && !editingBlock}
                                                disabled={!!data.video_file}
                                            />
                                            {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                                        </div>
                                    </div>
                                )}

                                {addingBlockType === 'image' && (
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Subir imagen desde tu PC (Máximo 5MB)</label>
                                            <input 
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp,image/gif"
                                                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-bex-primary hover:file:bg-blue-100"
                                                onChange={e => setData('image_file', e.target.files ? e.target.files[0] : null)}
                                            />
                                            {errors.image_file && <p className="text-sm text-red-500 mt-1">{errors.image_file}</p>}
                                        </div>
                                        <div className="relative flex items-center py-2">
                                            <div className="flex-grow border-t border-gray-200"></div>
                                            <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">O pega una URL</span>
                                            <div className="flex-grow border-t border-gray-200"></div>
                                        </div>
                                        <div>
                                            <input 
                                                type="url"
                                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary px-3 py-2" 
                                                placeholder="https://ejemplo.com/imagen.jpg"
                                                value={data.content}
                                                onChange={e => setData('content', e.target.value)}
                                                required={!data.image_file && !editingBlock}
                                                disabled={!!data.image_file}
                                            />
                                            {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                                        </div>
                                    </div>
                                )}

                                {['list', 'ordered_list'].includes(addingBlockType) && (
                                    <div>
                                        <label className="text-xs text-gray-500 mb-1 block">Un elemento por línea</label>
                                        <textarea 
                                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary min-h-[150px] p-3 text-sm" 
                                            placeholder="Elemento 1&#10;Elemento 2&#10;Elemento 3"
                                            value={data.content}
                                            onChange={e => setData('content', e.target.value)}
                                            required
                                        />
                                        {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                                    </div>
                                )}
                                
                                <div className="flex justify-end gap-2 pt-2">
                                    <Button type="button" variant="ghost" onClick={() => { setAddingBlockType(null); setEditingBlock(null); reset(); }}>Cancelar</Button>
                                    <Button type="submit" disabled={processing} className="bg-bex-primary hover:bg-blue-800">Guardar Bloque</Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div className="space-y-4 pb-12">
                    {publication.blocks?.map((block: any, index: number) => (
                        <div key={block.id} className="relative group flex items-start gap-2">
                            {/* Drag handles & Order arrows */}
                            <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity mt-2">
                                <button onClick={() => moveBlock(index, 'up')} disabled={index === 0} className="p-1 text-gray-400 hover:text-bex-primary disabled:opacity-30">▲</button>
                                <button onClick={() => moveBlock(index, 'down')} disabled={index === publication.blocks.length - 1} className="p-1 text-gray-400 hover:text-bex-primary disabled:opacity-30">▼</button>
                            </div>

                            <Card className="flex-1 hover:border-gray-300 transition-colors duration-200 border-transparent shadow-none hover:shadow-sm bg-transparent hover:bg-white">
                                <CardContent className="p-4 relative">
                                    {renderBlockContent(block)}
                                    
                                    {/* Action Buttons */}
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-white p-1 rounded-md shadow border">
                                        <span className="px-2 text-xs text-gray-400 flex items-center font-mono uppercase border-r mr-1">{block.type}</span>
                                        <button onClick={() => handleEdit(block)} className="p-1.5 rounded text-gray-500 hover:text-bex-primary hover:bg-gray-50">
                                            <EditIcon className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => setBlockToDelete(block.id)} className="p-1.5 rounded text-gray-500 hover:text-bex-danger hover:bg-gray-50">
                                            <Trash className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    ))}

                    {(!publication.blocks || publication.blocks.length === 0) && !addingBlockType && (
                        <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50/50">
                            <FileText className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                            <h3 className="text-lg font-medium text-gray-900">Documento vacío</h3>
                            <p className="mt-1 text-gray-500 text-sm">Comienza agregando un Título o Párrafo de Texto usando el menú superior.</p>
                        </div>
                    )}
                </div>
            </div>

            <Dialog open={blockToDelete !== null} onOpenChange={(open) => !open && setBlockToDelete(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Eliminar bloque</DialogTitle>
                        <DialogDescription>
                            ¿Estás seguro de que deseas eliminar este bloque? Esta acción no se puede deshacer.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setBlockToDelete(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={() => {
                            if (blockToDelete !== null) {
                                router.delete(route('admin.content-blocks.destroy', blockToDelete), {
                                    onSuccess: () => setBlockToDelete(null)
                                });
                            }
                        }}>
                            Eliminar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={showingMetaDialog} onOpenChange={setShowingMetaDialog}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Editar Metadatos del Artículo</DialogTitle>
                        <DialogDescription>
                            Modifica la información general de la publicación.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={(e) => { e.preventDefault(); updateMeta(e); setShowingMetaDialog(false); }} className="space-y-4 pt-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                            <input 
                                type="text" 
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary" 
                                value={metaForm.data.title}
                                onChange={e => metaForm.setData('title', e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Código de Referencia (Opcional)</label>
                            <input 
                                type="text" 
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary font-mono" 
                                value={metaForm.data.code}
                                onChange={e => metaForm.setData('code', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Etiquetas (Separadas por coma)</label>
                            <input 
                                type="text" 
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary" 
                                value={metaForm.data.tags}
                                onChange={e => metaForm.setData('tags', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Extracto / Descripción corta</label>
                            <textarea 
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary text-sm" 
                                rows={3}
                                value={metaForm.data.excerpt}
                                onChange={e => metaForm.setData('excerpt', e.target.value)}
                            />
                        </div>
                        <DialogFooter className="mt-4">
                            <Button type="button" variant="outline" onClick={() => setShowingMetaDialog(false)}>Cancelar</Button>
                            <Button type="submit" className="bg-bex-primary" disabled={metaForm.processing}>Guardar Cambios</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </BexLayout>
    );
}
