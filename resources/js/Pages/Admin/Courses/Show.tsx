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

export default function Show({ auth, course }: PageProps<{ course: any }>) {
    const [isCreatingModule, setIsCreatingModule] = useState(false);
    const { data, setData, post, processing, reset, errors } = useForm({
        course_id: course.id,
        title: '',
        description: '',
        status: 'DRAFT'
    });

    const submitModule = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.modules.store'), {
            onSuccess: () => {
                setIsCreatingModule(false);
                reset('title', 'description');
            }
        });
    };

    const [isEditingCourse, setIsEditingCourse] = useState(false);
    const { data: courseData, setData: setCourseData, put: updateCourse, processing: courseProcessing } = useForm({
        title: course.title,
        description: course.description || '',
        status: course.status,
        order: course.order
    });

    const submitCourseUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        updateCourse(route('admin.courses.update', course.id), {
            onSuccess: () => setIsEditingCourse(false)
        });
    };

    return (
        <BexLayout user={auth.user} header={
            <div className="flex items-center gap-4">
                <Link href={route('admin.learning-paths.show', course.learning_path_id)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <h2 className="text-2xl font-bold text-bex-primary">{course.title}</h2>
                <Badge variant="outline">{course.status}</Badge>
            </div>
        }>
            <Head title={course.title} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-medium">Módulos del Curso</h3>
                        <Button onClick={() => setIsCreatingModule(!isCreatingModule)} size="sm" className="bg-bex-primary hover:bg-blue-800">
                            <PlusCircle className="h-4 w-4 mr-2" /> Agregar Módulo
                        </Button>
                    </div>

                    {isCreatingModule && (
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-md">Nuevo Módulo</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitModule} className="space-y-4">
                                    <div>
                                        <Input placeholder="Título del módulo" value={data.title} onChange={e => setData('title', e.target.value)} required />
                                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                                    </div>
                                    <div>
                                        <Input placeholder="Descripción breve" value={data.description} onChange={e => setData('description', e.target.value)} />
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button type="button" variant="ghost" onClick={() => setIsCreatingModule(false)}>Cancelar</Button>
                                        <Button type="submit" disabled={processing} className="bg-bex-primary">Guardar Módulo</Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}

                    <div className="space-y-3">
                        {course.modules.map((module: any) => (
                            <div key={module.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3">
                                    <GripVertical className="text-gray-400 cursor-grab" />
                                    <div>
                                        <div className="font-medium text-gray-900">{module.title}</div>
                                        <div className="text-sm text-gray-500">Orden: {module.order}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Badge variant="secondary">{module.status}</Badge>
                                    <Link href={route('admin.modules.show', module.id)} className="p-2 text-gray-400 hover:text-bex-primary bg-gray-50 hover:bg-gray-100 rounded-md transition-colors">
                                        <Edit className="h-4 w-4" />
                                    </Link>
                                    <button onClick={() => {
                                        if (confirm('¿Eliminar módulo? Se eliminarán también sus lecciones y bloques de contenido.')) {
                                            router.delete(route('admin.modules.destroy', module.id));
                                        }
                                    }} className="p-2 text-gray-400 hover:text-bex-danger bg-gray-50 hover:bg-red-50 rounded-md transition-colors">
                                        <Trash className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        {course.modules.length === 0 && !isCreatingModule && (
                            <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                <p className="text-gray-500">Este curso no tiene módulos todavía.</p>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-between items-center border-t pt-8">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900">Evaluación Final</h3>
                            <p className="text-sm text-gray-500">Examen para validar conocimientos al terminar el curso.</p>
                        </div>
                        {(!course.quizzes || course.quizzes.length === 0) && (
                            <Button onClick={() => {
                                const title = prompt('Título de la evaluación:', 'Examen Final - ' + course.title);
                                if (title) {
                                    router.post(route('admin.courses.quizzes.store', course.id), {
                                        title,
                                        min_score_to_pass: 80
                                    });
                                }
                            }} size="sm" className="bg-green-600 hover:bg-green-700">
                                <PlusCircle className="h-4 w-4 mr-2" /> Crear Evaluación
                            </Button>
                        )}
                    </div>

                    <div className="space-y-3 pb-8">
                        {course.quizzes?.map((quiz: any) => (
                            <div key={quiz.id} className="flex items-center justify-between p-4 bg-green-50/50 border border-green-200 rounded-lg shadow-sm">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-green-100 rounded-full flex flex-col items-center justify-center text-green-700 font-bold leading-none shadow-sm">
                                        <span className="text-xs font-normal">Min</span>
                                        <span>{quiz.min_score_to_pass}%</span>
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900">{quiz.title}</div>
                                        <div className="text-sm text-gray-600">{quiz.questions?.length || 0} Preguntas configuradas</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Badge className="bg-green-100 text-green-800 border-none">
                                        {quiz.is_active ? 'Activa' : 'Inactiva'}
                                    </Badge>
                                    <Link href={route('admin.courses.quizzes.show', [course.id, quiz.id])} className="px-3 py-1.5 text-sm font-medium text-green-700 bg-white shadow-sm border border-green-200 rounded-md hover:bg-green-50 transition-colors">
                                        Gestionar Preguntas
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Detalles del Curso</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Pertenece a</div>
                                <Link href={route('admin.learning-paths.show', course.learning_path_id)} className="text-sm text-bex-primary hover:underline">
                                    {course.learning_path?.title || 'Ruta'}
                                </Link>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Slug</div>
                                <div className="font-mono text-xs bg-gray-100 p-2 rounded mt-1">{course.slug}</div>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Descripción</div>
                                <div className="text-sm mt-1">{course.description || 'Sin descripción.'}</div>
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Creador</div>
                                <div className="text-sm mt-1">{course.creator?.name} {course.creator?.last_name}</div>
                            </div>
                            
                            <Dialog open={isEditingCourse} onOpenChange={setIsEditingCourse}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="w-full mt-4">Editar Propiedades</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Editar Propiedades del Curso</DialogTitle>
                                    </DialogHeader>
                                    <form onSubmit={submitCourseUpdate} className="space-y-4 py-4">
                                        <div>
                                            <label className="text-sm font-medium">Título</label>
                                            <Input 
                                                value={courseData.title} 
                                                onChange={e => setCourseData('title', e.target.value)} 
                                                required 
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium">Descripción</label>
                                            <textarea 
                                                className="w-full mt-1 rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary text-sm p-2" 
                                                value={courseData.description} 
                                                onChange={e => setCourseData('description', e.target.value)} 
                                                rows={4}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium">Estado</label>
                                            <select 
                                                className="w-full mt-1 rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary text-sm p-2"
                                                value={courseData.status}
                                                onChange={e => setCourseData('status', e.target.value)}
                                            >
                                                <option value="DRAFT">Borrador (DRAFT)</option>
                                                <option value="PUBLISHED">Publicado (PUBLISHED)</option>
                                                <option value="ARCHIVED">Archivado (ARCHIVED)</option>
                                            </select>
                                        </div>
                                        <DialogFooter>
                                            <Button type="button" variant="outline" onClick={() => setIsEditingCourse(false)}>Cancelar</Button>
                                            <Button type="submit" disabled={courseProcessing} className="bg-bex-primary">Guardar Cambios</Button>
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
