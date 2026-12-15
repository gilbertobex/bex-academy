import { Head, Link, router } from '@inertiajs/react';
import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { PlusCircle, Search, FileText, Trash2, Edit } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/Components/ui/dialog';

export default function Index({ auth, publications }: PageProps<{ publications: any }>) {
    const [search, setSearch] = useState('');
    const [publicationToDelete, setPublicationToDelete] = useState<number | null>(null);

    return (
        <BexLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">WikiBEX Publicaciones</h2>}
        >
            <Head title="WikiBEX Publicaciones" />

            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 py-8">
                <div className="flex justify-between items-center mb-6">
                    <div className="relative w-96">
                        <input
                            type="text"
                            placeholder="Buscar por título o código..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-bex-primary"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    </div>
                    
                    <Link href={route('admin.wikibex.publications.create')}>
                        <Button className="bg-bex-primary hover:bg-blue-800">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Nueva Publicación
                        </Button>
                    </Link>
                </div>

                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6 text-gray-900">
                        {publications.data.length === 0 ? (
                            <div className="text-center py-12 text-gray-500">
                                <FileText className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                                <p>No hay publicaciones aún.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead>
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Código</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Última Modificación</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {publications.data.map((pub: any) => (
                                            <tr key={pub.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                                                    {pub.code || '-'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="text-sm font-medium text-gray-900">{pub.title}</div>
                                                    <div className="text-sm text-gray-500 truncate max-w-xs">{pub.excerpt}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex flex-col gap-1">
                                                        <Badge variant={pub.status === 'PUBLISHED' ? 'default' : 'secondary'} className="w-fit">
                                                            {pub.status}
                                                        </Badge>
                                                        <Badge variant="outline" className={pub.visibility === 'PUBLIC' ? 'text-green-600 border-green-200 bg-green-50 w-fit' : 'text-orange-600 border-orange-200 bg-orange-50 w-fit'}>
                                                            {pub.visibility === 'PUBLIC' ? 'Público' : 'Interno'}
                                                        </Badge>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(pub.updated_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <div className="flex justify-end space-x-2">
                                                        <Link href={route('admin.wikibex.publications.edit', pub.id)}>
                                                            <Button variant="outline" size="sm">
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                        </Link>
                                                        <Button variant="destructive" size="sm" onClick={() => setPublicationToDelete(pub.id)}>
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Dialog open={publicationToDelete !== null} onOpenChange={(open) => !open && setPublicationToDelete(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Eliminar publicación</DialogTitle>
                        <DialogDescription>
                            ¿Estás seguro de que deseas eliminar esta publicación? Esta acción no se puede deshacer.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setPublicationToDelete(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={() => {
                            if (publicationToDelete !== null) {
                                router.delete(route('admin.wikibex.publications.destroy', publicationToDelete), {
                                    onSuccess: () => setPublicationToDelete(null)
                                });
                            }
                        }}>
                            Eliminar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </BexLayout>
    );
}
