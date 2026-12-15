import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { ArrowLeft, PlusCircle, Trash, CheckCircle2, GripVertical, AlertCircle } from 'lucide-react';
import { Badge } from '@/Components/ui/badge';

export default function Show({ auth, course, quiz }: PageProps<{ course: any, quiz: any }>) {
    const [isAddingQuestion, setIsAddingQuestion] = useState(false);
    const { data, setData, post, processing, reset, errors } = useForm({
        question_text: '',
        options: [
            { text: '', id: '1' },
            { text: '', id: '2' },
            { text: '', id: '3' },
            { text: '', id: '4' }
        ],
        correct_answer: '1'
    });

    const updateOption = (index: number, text: string) => {
        const newOptions = [...data.options];
        newOptions[index].text = text;
        setData('options', newOptions);
    };

    const submitQuestion = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Ensure all options have text
        if (data.options.some(opt => opt.text.trim() === '')) {
            alert('Por favor, llena todas las 4 opciones.');
            return;
        }

        post(route('admin.courses.quizzes.questions.store', [course.id, quiz.id]), {
            onSuccess: () => {
                setIsAddingQuestion(false);
                reset();
            }
        });
    };

    const deleteQuestion = (questionId: number) => {
        if (confirm('¿Eliminar pregunta permanentemente?')) {
            router.delete(route('admin.courses.quizzes.questions.destroy', [course.id, quiz.id, questionId]));
        }
    };

    return (
        <BexLayout user={auth.user} header={
            <div className="flex items-center gap-4">
                <Link href={route('admin.courses.show', course.id)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                </Link>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">{quiz.title}</h2>
                    <p className="text-sm text-gray-500">Curso: {course.title}</p>
                </div>
            </div>
        }>
            <Head title={`Examen: ${quiz.title}`} />

            <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <Card className="bg-white">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-blue-50 text-bex-primary flex items-center justify-center font-bold text-xl">
                                {quiz.questions?.length || 0}
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Preguntas</div>
                                <div className="font-medium">Total en examen</div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-white">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold text-xl">
                                {quiz.min_score_to_pass}%
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Aprobación</div>
                                <div className="font-medium">Puntaje mínimo</div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-white">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className="h-12 w-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
                                <CheckCircle2 className="h-6 w-6" />
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-gray-500">Estado</div>
                                <div className="font-medium">{quiz.is_active ? 'Activo' : 'Inactivo'}</div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex justify-between items-center border-b pb-4">
                    <h3 className="text-xl font-bold text-gray-900">Banco de Preguntas</h3>
                    <Button onClick={() => setIsAddingQuestion(!isAddingQuestion)} className="bg-bex-primary hover:bg-blue-800">
                        <PlusCircle className="mr-2 h-4 w-4" /> Agregar Pregunta
                    </Button>
                </div>

                {isAddingQuestion && (
                    <Card className="border-bex-primary shadow-lg border-2">
                        <CardHeader className="bg-blue-50/50 border-b">
                            <CardTitle className="text-lg text-bex-primary">Nueva Pregunta (Selección Única)</CardTitle>
                            <CardDescription>Escribe la pregunta y 4 opciones. Selecciona cuál es la correcta.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            <form onSubmit={submitQuestion} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pregunta</label>
                                    <Input 
                                        placeholder="Ej: ¿Qué es el Phishing?" 
                                        value={data.question_text} 
                                        onChange={e => setData('question_text', e.target.value)} 
                                        required 
                                        className="text-lg p-6"
                                    />
                                    {errors.question_text && <p className="text-red-500 text-xs mt-1">{errors.question_text}</p>}
                                </div>

                                <div className="space-y-4">
                                    <label className="block text-sm font-semibold text-gray-700">Opciones de Respuesta</label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {data.options.map((opt, index) => (
                                            <div 
                                                key={opt.id} 
                                                className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${data.correct_answer === opt.id ? 'border-green-500 bg-green-50/30' : 'border-gray-200 bg-white'}`}
                                            >
                                                <input 
                                                    type="radio" 
                                                    name="correct_answer" 
                                                    value={opt.id}
                                                    checked={data.correct_answer === opt.id}
                                                    onChange={() => setData('correct_answer', opt.id)}
                                                    className="w-5 h-5 text-green-600 focus:ring-green-500 border-gray-300"
                                                />
                                                <Input 
                                                    placeholder={`Opción ${index + 1}`}
                                                    value={opt.text}
                                                    onChange={e => updateOption(index, e.target.value)}
                                                    className={`border-none shadow-none focus-visible:ring-0 px-0 ${data.correct_answer === opt.id ? 'font-medium text-green-900 bg-transparent' : ''}`}
                                                    required
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                        <AlertCircle className="h-3 w-3" /> Selecciona el círculo verde para marcar la respuesta correcta.
                                    </p>
                                </div>

                                <div className="flex justify-end gap-3 pt-4 border-t">
                                    <Button type="button" variant="ghost" onClick={() => setIsAddingQuestion(false)}>Cancelar</Button>
                                    <Button type="submit" disabled={processing} className="bg-bex-primary hover:bg-blue-800">
                                        Guardar Pregunta
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div className="space-y-4">
                    {quiz.questions?.map((question: any, index: number) => (
                        <Card key={question.id} className="hover:shadow-md transition-shadow relative overflow-hidden group">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-bex-primary"></div>
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-none">Pregunta {index + 1}</Badge>
                                        </div>
                                        <h4 className="text-lg font-bold text-gray-900 mb-4">{question.question_text}</h4>
                                        
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {question.options.map((opt: any) => (
                                                <div 
                                                    key={opt.id} 
                                                    className={`px-4 py-2 rounded-md text-sm ${question.correct_answer === opt.id ? 'bg-green-100 text-green-800 font-semibold border border-green-200' : 'bg-gray-50 text-gray-600 border border-gray-100'}`}
                                                >
                                                    {opt.text}
                                                    {question.correct_answer === opt.id && <CheckCircle2 className="inline h-4 w-4 ml-2 text-green-600" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        onClick={() => deleteQuestion(question.id)}
                                        className="text-gray-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all shrink-0"
                                    >
                                        <Trash className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}

                    {(!quiz.questions || quiz.questions.length === 0) && !isAddingQuestion && (
                        <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 className="h-8 w-8 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-700">Tu examen está vacío</h3>
                            <p className="text-gray-500 mt-2 max-w-sm mx-auto">Comienza agregando preguntas de selección múltiple para evaluar a los estudiantes.</p>
                            <Button onClick={() => setIsAddingQuestion(true)} className="mt-6 bg-white text-bex-primary border border-gray-200 shadow-sm hover:bg-gray-50">
                                <PlusCircle className="mr-2 h-4 w-4" /> Agregar primera pregunta
                            </Button>
                        </div>
                    )}
                </div>

            </div>
        </BexLayout>
    );
}
