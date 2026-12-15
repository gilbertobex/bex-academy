import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/Components/ui/dialog';
import { PlusCircle, Edit, Trash, ArrowLeft, GripVertical } from 'lucide-react';

export default function Show({ auth, module }: PageProps<{ module: any }>) {
    const [isCreatingLesson, setIsCreatingLesson] = useState(false);
    const { data, setData, post, processing, reset, errors } = useForm({
        module_id: module.id,
        title: '',
        status: 'DRAFT'
    });

    const submitLesson = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.lessons.store'), {
            onSuccess: () => {
                setIsCreatingLesson(false);
                reset('title');
            }
        });
    };

    const [isEditingModule, setIsEditingModule] = useState(false);
    const { data: moduleData, setData: setModuleData, put: updateModule, processing: moduleProcessing } = useForm({
        title: module.title,
        description: module.description || '',
        status: module.status,
        order: module.order
    });

    const submitModuleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        updateModule(route('admin.modules.update', module.id), {
            onSuccess: () => setIsEditingModule(false)
        });
    };

    return (
        <BexLayout user={auth.user} header={
            <div className="flex items-center gap-4">
                <Link href={route('admin.courses.show', module.course_id)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <h2 className="text-2xl font-bold text-bex-primary">{module.title}</h2>
                <Badge variant="outline">{module.status}</Badge>
            </div>
        }>
            <Head title={module.title} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Lecciones del Módulo</h3>
                        <Button onClick={() => setIsCreatingLesson(!isCreatingLesson)} size="sm" className="bg-bex-primary hover:bg-blue-800">
                            <PlusCircle className="h-4 w-4 mr-2" /> Agregar Lección
                        </Button>
                    </div>

                    {isCreatingLesson && (
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-md">Nueva Lección</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitLesson} className="space-y-4">
                                    <div>
                                        <Input placeholder="Título de la lección" value={data.title} onChange={e => setData('title', e.target.value)} required />
                                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button type="button" variant="ghost" onClick={() => setIsCreatingLesson(false)}>Cancelar</Button>
                                        <Button type="submit" disabled={processing} className="bg-bex-primary">Guardar Lección</Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    <div className="space-y-3">
                        {module.lessons.map((lesson: any) => (
                            <div key={lesson.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3">
                                    <GripVertical className="text-gray-400 cursor-grab" />
                                    <div>
                                        <div className="font-medium text-gray-900">{lesson.title}</div>
                                        <div className="text-sm text-gray-500">Orden: {lesson.order}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Badge variant="secondary">{lesson.status}</Badge>
                                    <Link href={route('admin.lessons.show', lesson.id)} className="p-2 text-gray-400 hover:text-bex-primary bg-gray-50 hover:bg-gray-100 rounded-md transition-colors">
                                        <Edit className="h-4 w-4" />
                                    </Link>
                                    <button onClick={() => {
                                        if (confirm('¿Eliminar lección? Se eliminarán también sus bloques de contenido.')) {
                                            router.delete(route('admin.lessons.destroy', lesson.id));
                                        }
                                    }} className="p-2 text-gray-400 hover:text-bex-danger bg-gray-50 hover:bg-red-50 rounded-md transition-colors">
                                        <Trash className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        {module.lessons.length === 0 && !isCreatingLesson && (
                            <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                <p className="text-gray-500">Este módulo no tiene lecciones todavía.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Detalles del Módulo</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Pertenece a</div>
                                <Link href={route('admin.courses.show', module.course_id)} className="text-sm text-bex-primary hover:underline">
                                    {module.course?.title || 'Curso'}
                                </Link>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Ruta</div>
                                <div className="text-sm mt-1">{module.course?.learning_path?.title || 'N/A'}</div>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Descripción</div>
                                <div className="text-sm mt-1">{module.description || 'Sin descripción.'}</div>
                            </div>

                            <Dialog open={isEditingModule} onOpenChange={setIsEditingModule}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="w-full mt-4">Editar Propiedades</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Editar Propiedades del Módulo</DialogTitle>
                                    </DialogHeader>
                                    <form onSubmit={submitModuleUpdate} className="space-y-4 py-4">
                                        <div>
                                            <label className="text-sm font-medium">Título</label>
                                            <Input 
                                                value={moduleData.title} 
                                                onChange={e => setModuleData('title', e.target.value)} 
                                                required 
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium">Descripción</label>
                                            <textarea 
                                                className="w-full mt-1 rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary text-sm p-2" 
                                                value={moduleData.description} 
                                                onChange={e => setModuleData('description', e.target.value)} 
                                                rows={4}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium">Estado</label>
                                            <select 
                                                className="w-full mt-1 rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary text-sm p-2"
                                                value={moduleData.status}
                                                onChange={e => setModuleData('status', e.target.value)}
                                            >
                                                <option value="DRAFT">Borrador (DRAFT)</option>
                                                <option value="PUBLISHED">Publicado (PUBLISHED)</option>
                                                <option value="ARCHIVED">Archivado (ARCHIVED)</option>
                                            </select>
                                        </div>
                                        <DialogFooter>
                                            <Button type="button" variant="outline" onClick={() => setIsEditingModule(false)}>Cancelar</Button>
                                            <Button type="submit" disabled={moduleProcessing} className="bg-bex-primary">Guardar Cambios</Button>
                                        </DialogFooter>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </BexLayout>
    );
}
