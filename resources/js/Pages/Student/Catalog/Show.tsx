import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Card, CardContent } from '@/Components/ui/card';
import { Button } from '@/Components/ui/button';
import { BookOpen, Map, ArrowLeft, PlayCircle, Clock, Award, CheckCircle2 } from 'lucide-react';

export default function Show({ auth, learningPath, completedCourseIds = [] }: PageProps<{ learningPath: any, completedCourseIds?: number[] }>) {
    return (
        <BexLayout user={auth.user}>
            <Head title={learningPath.title} />

            <div className="space-y-8 animate-in fade-in duration-500">
                {/* Header Back Button */}
                <Link href={route('catalog.index')} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-bex-primary transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Volver al catálogo
                </Link>

                {/* Hero Section */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                        <Map className="w-64 h-64 text-bex-primary" />
                    </div>
                    
                    <div className="bg-gradient-to-br from-bex-primary to-blue-600 rounded-2xl p-6 text-white shadow-lg shrink-0 z-10">
                        <Map className="w-16 h-16" />
                    </div>
                    
                    <div className="z-10 flex-1">
                        <div className="flex flex-wrap gap-2 mb-3">
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded uppercase tracking-wider">
                                Ruta de Aprendizaje
                            </span>
                            <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center">
                                <BookOpen className="w-3 h-3 mr-1" /> {learningPath.courses?.length || 0} Cursos
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                            {learningPath.title}
                        </h1>
                        <p className="text-lg text-gray-600 mb-8 max-w-3xl leading-relaxed">
                            {learningPath.description || 'Esta ruta está diseñada para llevarte paso a paso por los conceptos clave necesarios para dominar este tema en BEX.'}
                        </p>
                        <Button size="lg" className="bg-bex-primary hover:bg-blue-800 shadow-md font-semibold text-base px-8">
                            Comenzar Ruta <PlayCircle className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Courses List */}
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8 border-b pb-4">
                        <h2 className="text-2xl font-bold text-gray-900">Cursos de la ruta</h2>
                        <p className="text-gray-500 mt-1">Sigue el orden sugerido para un aprendizaje óptimo.</p>
                    </div>

                    <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                        {learningPath.courses?.map((course: any, index: number) => {
                            const isCompleted = completedCourseIds.includes(course.id);
                            return (
                            <div key={course.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                {/* Icon / Node */}
                                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 font-bold text-sm ${isCompleted ? 'bg-green-100 text-green-600 border-green-50' : 'bg-blue-100 text-bex-primary'}`}>
                                    {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : (index + 1)}
                                </div>
                                
                                {/* Card */}
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4">
                                    <Link href={route('student.courses.show', course.slug)} className="block">
                                        <Card className={`hover:border-bex-primary hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1 ${isCompleted ? 'border-green-200 bg-green-50/10' : ''}`}>
                                            <CardContent className="p-5">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-bex-primary transition-colors">
                                                        {course.title}
                                                    </h3>
                                                    {isCompleted && (
                                                        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                                            <CheckCircle2 className="h-3 w-3" /> Completado
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                                    {course.description || 'Sin descripción'}
                                                </p>
                                                <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <BookOpen className="h-4 w-4 text-gray-400" />
                                                        {course.modules_count || 0} Módulos
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <PlayCircle className={`h-4 w-4 ${isCompleted ? 'text-green-500' : 'text-gray-400'}`} />
                                                        {isCompleted ? 'Repasar curso' : 'Empezar ahora'}
                                                    </span>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                </div>
                            </div>
                        )})}

                        {(!learningPath.courses || learningPath.courses.length === 0) && (
                            <div className="text-center py-12 relative z-10 bg-white rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500">Aún no hay cursos asignados a esta ruta.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </BexLayout>
    );
}
