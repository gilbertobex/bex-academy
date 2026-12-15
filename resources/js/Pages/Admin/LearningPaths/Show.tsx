import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { PlusCircle, Edit, Trash, ArrowLeft, GripVertical } from 'lucide-react';

export default function Show({ auth, learningPath }: PageProps<{ learningPath: any }>) {
    const [isCreatingCourse, setIsCreatingCourse] = useState(false);
    const [isEditingPath, setIsEditingPath] = useState(false);
    
    const { data: editData, setData: setEditData, put: putEdit, processing: processingEdit, reset: resetEdit } = useForm({
        title: learningPath.title,
        description: learningPath.description || '',
        status: learningPath.status,
        visibility: learningPath.visibility || 'INTERNAL'
    });

    const submitEditPath = (e: React.FormEvent) => {
        e.preventDefault();
        putEdit(route('admin.learning-paths.update', learningPath.id), {
            onSuccess: () => {
                setIsEditingPath(false);
            }
        });
    };

    const { data, setData, post, processing, reset, errors } = useForm({
        learning_path_id: learningPath.id,
        title: '',
        description: '',
        status: 'DRAFT'
    });

    const submitCourse = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.courses.store'), {
            onSuccess: () => {
                setIsCreatingCourse(false);
                reset('title', 'description');
            }
        });
    };

    return (
        <BexLayout user={auth.user} header={
            <div className="flex items-center gap-4">
                <Link href={route('admin.learning-paths.index')} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <h2 className="text-2xl font-bold text-bex-primary">{learningPath.title}</h2>
                <Badge variant="outline">{learningPath.status}</Badge>
            </div>
        }>
            <Head title={learningPath.title} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Cursos de la Ruta</h3>
                        <Button onClick={() => setIsCreatingCourse(!isCreatingCourse)} size="sm" className="bg-bex-primary hover:bg-blue-800">
                            <PlusCircle className="h-4 w-4 mr-2" /> Agregar Curso
                        </Button>
                    </div>

                    {isCreatingCourse && (
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-md">Nuevo Curso</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitCourse} className="space-y-4">
                                    <div>
                                        <Input placeholder="Título del curso" value={data.title} onChange={e => setData('title', e.target.value)} required />
                                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                                    </div>
                                    <div>
                                        <Input placeholder="Descripción breve" value={data.description} onChange={e => setData('description', e.target.value)} />
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button type="button" variant="ghost" onClick={() => setIsCreatingCourse(false)}>Cancelar</Button>
                                        <Button type="submit" disabled={processing} className="bg-bex-primary">Guardar Curso</Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    <div className="space-y-3">
                        {learningPath.courses.map((course: any) => (
                            <div key={course.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3">
                                    <GripVertical className="text-gray-400 cursor-grab" />
                                    <div>
                                        <div className="font-medium text-gray-900">{course.title}</div>
                                        <div className="text-sm text-gray-500">Orden: {course.order}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Badge variant="secondary">{course.status}</Badge>
                                    <Link href={route('admin.courses.show', course.id)} className="p-2 text-gray-400 hover:text-bex-primary bg-gray-50 hover:bg-gray-100 rounded-md transition-colors">
                                        <Edit className="h-4 w-4" />
                                    </Link>
                                    <button onClick={() => {
                                        if (confirm('¿Eliminar curso? Se eliminarán también sus módulos y lecciones.')) {
                                            router.delete(route('admin.courses.destroy', course.id));
                                        }
                                    }} className="p-2 text-gray-400 hover:text-bex-danger bg-gray-50 hover:bg-red-50 rounded-md transition-colors">
                                        <Trash className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        {learningPath.courses.length === 0 && !isCreatingCourse && (
                            <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                <p className="text-gray-500">Esta ruta no tiene cursos todavía.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Detalles de la Ruta</CardTitle>
                            {!isEditingPath && (
                                <Button variant="outline" size="sm" onClick={() => setIsEditingPath(true)}>
                                    <Edit className="h-4 w-4" />
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {isEditingPath ? (
                                <form onSubmit={submitEditPath} className="space-y-4">
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700">Título</label>
                                        <Input value={editData.title} onChange={e => setEditData('title', e.target.value)} required />
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700">Descripción</label>
                                        <Input value={editData.description} onChange={e => setEditData('description', e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700">Estado</label>
                                        <select 
                                            className="w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-md shadow-sm"
                                            value={editData.status}
                                            onChange={e => setEditData('status', e.target.value)}
                                        >
                                            <option value="DRAFT">Borrador</option>
                                            <option value="PUBLISHED">Publicado</option>
                                            <option value="ARCHIVED">Archivado</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-700">Visibilidad</label>
                                        <select 
                                            className="w-full border-gray-300 focus:border-bex-primary focus:ring-bex-primary rounded-md shadow-sm"
                                            value={editData.visibility}
                                            onChange={e => setEditData('visibility', e.target.value)}
                                        >
                                            <option value="INTERNAL">Interno (Solo Staff BEX)</option>
                                            <option value="PUBLIC">Público (Clientes/Aliados con Licencia)</option>
                                        </select>
                                    </div>
                                    <div className="flex justify-end gap-2 pt-2">
                                        <Button type="button" variant="ghost" onClick={() => setIsEditingPath(false)}>Cancelar</Button>
                                        <Button type="submit" disabled={processingEdit} className="bg-bex-primary">Guardar</Button>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-500">Slug</div>
                                        <div className="font-mono text-xs bg-gray-100 p-2 rounded mt-1">{learningPath.slug}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-500">Visibilidad</div>
                                        <Badge variant="outline" className={`mt-1 ${learningPath.visibility === 'PUBLIC' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
                                            {learningPath.visibility === 'PUBLIC' ? 'Pública' : 'Interna'}
                                        </Badge>
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-500">Descripción</div>
                                        <div className="text-sm mt-1">{learningPath.description || 'Sin descripción.'}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-500">Creador</div>
                                        <div className="text-sm mt-1">{learningPath.creator.name} {learningPath.creator.last_name}</div>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </BexLayout>
    );
}
