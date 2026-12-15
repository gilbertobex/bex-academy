import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { Bold, Italic, Underline as UnderlineIcon, Strikethrough, Code, Heading2, Heading3, List, ListOrdered, Quote, Minus, Link as LinkIcon, Image as ImageIcon, AlignLeft, AlignCenter, AlignRight, AlignJustify, Undo, Redo, Table as TableIcon, Trash2, ArrowRightToLine, ArrowDownToLine, Trash } from 'lucide-react';
import { useCallback, useEffect } from 'react';

interface TipTapEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) {
        return null;
    }

    const addImage = useCallback(() => {
        const url = window.prompt('URL de la imagen');
        if (url) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    }, [editor]);

    const handleImageUpload = async (file: File) => {
        const formData = new FormData();
        formData.append('image', file);
        
        try {
            // Replace with your actual upload endpoint and response format
            const response = await fetch('/admin/wiki/upload-image', {
                method: 'POST',
                body: formData,
                headers: {
                    'X-CSRF-TOKEN': (document.head.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                editor.chain().focus().setImage({ src: data.url }).run();
            } else {
                alert('Error subiendo imagen');
            }
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Error subiendo imagen');
        }
    };

    const triggerImageUpload = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e: any) => {
            if (e.target.files && e.target.files[0]) {
                handleImageUpload(e.target.files[0]);
            }
        };
        input.click();
    };

    const setLink = useCallback(() => {
        const previousUrl = editor.getAttributes('link').href
        const url = window.prompt('URL', previousUrl)
        
        if (url === null) {
            return
        }

        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run()
            return
        }

        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
    }, [editor])

    const ToolbarButton = ({ onClick, isActive, disabled, children, title }: any) => (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            title={title}
            className={`p-1.5 rounded-lg transition-colors ${
                isActive ? 'bg-blue-100 text-bex-primary font-bold' : 'text-gray-600 hover:bg-gray-100'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {children}
        </button>
    );

    return (
        <div className="flex items-center gap-1 p-2 bg-gray-50 border-b border-gray-200 rounded-t-xl sticky top-0 z-10 overflow-x-auto hide-scrollbar">
            <div className="flex items-center gap-1 min-w-max">
                <ToolbarButton onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="Negrita (Cmd+B)">
                <Bold className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="Cursiva (Cmd+I)">
                <Italic className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="Subrayado (Cmd+U)">
                <UnderlineIcon className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')} title="Tachado">
                <Strikethrough className="w-4 h-4" />
            </ToolbarButton>
            
            <div className="w-px h-6 bg-gray-300 mx-1"></div>
            
            <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} isActive={editor.isActive('heading', { level: 2 })} title="Título Principal (H2)">
                <Heading2 className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} isActive={editor.isActive('heading', { level: 3 })} title="Título 3">
                <Heading3 className="w-4 h-4" />
            </ToolbarButton>

            <div className="w-px h-6 bg-gray-300 mx-1"></div>

            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('left').run()} isActive={editor.isActive({ textAlign: 'left' })} title="Alinear a la izquierda">
                <AlignLeft className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('center').run()} isActive={editor.isActive({ textAlign: 'center' })} title="Centrar">
                <AlignCenter className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('right').run()} isActive={editor.isActive({ textAlign: 'right' })} title="Alinear a la derecha">
                <AlignRight className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('justify').run()} isActive={editor.isActive({ textAlign: 'justify' })} title="Justificar">
                <AlignJustify className="w-4 h-4" />
            </ToolbarButton>

            <div className="w-px h-6 bg-gray-300 mx-1"></div>

            <ToolbarButton onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="Lista con viñetas">
                <List className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="Lista numerada">
                <ListOrdered className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')} title="Cita">
                <Quote className="w-4 h-4" />
            </ToolbarButton>
            
            <div className="w-px h-6 bg-gray-300 mx-1"></div>

            <ToolbarButton onClick={setLink} isActive={editor.isActive('link')} title="Enlace">
                <LinkIcon className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={triggerImageUpload} title="Subir Imagen">
                <ImageIcon className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Separador">
                <Minus className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} title="Insertar Tabla">
                <TableIcon className="w-4 h-4" />
            </ToolbarButton>

            <div className="w-px h-6 bg-gray-300 mx-1 flex-grow"></div>

            <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Deshacer (Cmd+Z)">
                <Undo className="w-4 h-4" />
            </ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Rehacer (Cmd+Shift+Z)">
                <Redo className="w-4 h-4" />
            </ToolbarButton>

            {editor.isActive('table') && (
                <>
                    <div className="w-px h-6 bg-blue-200 mx-1"></div>
                    <div className="flex items-center bg-blue-50 rounded-md p-0.5 border border-blue-100">
                        <ToolbarButton onClick={() => editor.chain().focus().addColumnAfter().run()} title="Agregar Columna">
                            <ArrowRightToLine className="w-4 h-4 text-blue-600" />
                        </ToolbarButton>
                        <ToolbarButton onClick={() => editor.chain().focus().deleteColumn().run()} title="Eliminar Columna">
                            <Trash className="w-4 h-4 text-blue-600" />
                        </ToolbarButton>
                        <ToolbarButton onClick={() => editor.chain().focus().addRowAfter().run()} title="Agregar Fila">
                            <ArrowDownToLine className="w-4 h-4 text-blue-600" />
                        </ToolbarButton>
                        <ToolbarButton onClick={() => editor.chain().focus().deleteRow().run()} title="Eliminar Fila">
                            <Trash className="w-4 h-4 text-blue-600" />
                        </ToolbarButton>
                        <ToolbarButton onClick={() => editor.chain().focus().deleteTable().run()} title="Eliminar Tabla">
                            <Trash2 className="w-4 h-4 text-red-500" />
                        </ToolbarButton>
                    </div>
                </>
            )}
            </div>
        </div>
    );
};

export default function TipTapEditor({ value, onChange, placeholder = 'Escribe aquí...' }: TipTapEditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [2, 3],
                },
            }),
            Underline,
            Image.configure({
                HTMLAttributes: {
                    class: 'rounded-xl max-w-full my-4 border border-gray-200 shadow-sm mx-auto',
                },
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-bex-primary underline decoration-bex-primary/50 underline-offset-2',
                },
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Placeholder.configure({
                placeholder: placeholder,
                emptyEditorClass: 'is-editor-empty',
            }),
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        content: value,
        editorProps: {
            attributes: {
                class: 'prose dark:prose-invert max-w-none focus:outline-none min-h-[400px] p-6 text-gray-800',
            },
            handleDrop: (view, event, slice, moved) => {
                if (!moved && event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
                    const file = event.dataTransfer.files[0];
                    if (file.type.startsWith('image/')) {
                        event.preventDefault();
                        const formData = new FormData();
                        formData.append('image', file);
                        
                        fetch('/admin/wiki/upload-image', {
                            method: 'POST',
                            body: formData,
                            headers: {
                                'X-CSRF-TOKEN': (document.head.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                            }
                        })
                        .then(res => res.json())
                        .then(data => {
                            if (data.url) {
                                const { schema } = view.state;
                                const coordinates = view.posAtCoords({ left: event.clientX, top: event.clientY });
                                if (coordinates) {
                                    const node = schema.nodes.image.create({ src: data.url });
                                    const transaction = view.state.tr.insert(coordinates.pos, node);
                                    view.dispatch(transaction);
                                }
                            }
                        })
                        .catch(err => console.error(err));
                        return true;
                    }
                }
                return false;
            }
        },
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    useEffect(() => {
        if (editor && editor.getHTML() !== value) {
            // Check to prevent cyclic updates
            if (value === '' && editor.isEmpty) return;
            // editor.commands.setContent(value); 
            // We usually don't want to update content on every value change if the editor itself caused the change.
            // TipTap handles state nicely, but if value changes from outside (e.g. data reset), we need this:
        }
    }, [value, editor]);

    return (
        <div className="border border-gray-300 rounded-xl bg-white overflow-hidden focus-within:border-bex-primary focus-within:ring-1 focus-within:ring-bex-primary shadow-sm">
            <MenuBar editor={editor} />
            <div className="bg-white" onClick={() => editor?.commands.focus()}>
                <EditorContent editor={editor} />
            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
                .ProseMirror p.is-editor-empty:first-child::before {
                    color: #adb5bd;
                    content: attr(data-placeholder);
                    float: left;
                    height: 0;
                    pointer-events: none;
                }
                .ProseMirror h2 { font-size: 1.5em; font-weight: 700; margin-top: 1em; margin-bottom: 0.5em; }
                .ProseMirror h3 { font-size: 1.17em; font-weight: 600; margin-top: 1em; margin-bottom: 0.5em; }
                .ProseMirror ul { list-style-type: disc; padding-left: 1.5em; margin-bottom: 1em; }
                .ProseMirror ol { list-style-type: decimal; padding-left: 1.5em; margin-bottom: 1em; }
                .ProseMirror blockquote { border-left: 3px solid #e5e7eb; padding-left: 1rem; color: #6b7280; font-style: italic; margin-left: 0; margin-right: 0; }
                .ProseMirror hr { border: none; border-top: 1px solid #e5e7eb; margin: 2em 0; }
                .ProseMirror table { border-collapse: collapse; table-layout: fixed; width: 100%; margin: 0; overflow: hidden; }
                .ProseMirror table td, .ProseMirror table th { min-width: 1em; border: 2px solid #ced4da; padding: 3px 5px; vertical-align: top; box-sizing: border-box; position: relative; }
                .ProseMirror table th { font-weight: bold; text-align: left; background-color: #f1f3f5; }
                .ProseMirror table .column-resize-handle { position: absolute; right: -2px; top: 0; bottom: -2px; width: 4px; background-color: #adf; pointer-events: none; }
                .ProseMirror table p { margin: 0; }
            `}} />
        </div>
    );
}
