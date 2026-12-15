import { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import { BookOpen, PlayCircle, Menu, X, ArrowLeft, ChevronDown, ChevronRight, CheckCircle2, Award, AlertCircle } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { router } from '@inertiajs/react';

import Certificate from '@/Components/Certificate';

function QuizView({ quiz, course, flash }: { quiz: any, course: any, flash: any }) {
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [validationError, setValidationError] = useState('');
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;
    
    const submitQuiz = () => {
        if (Object.keys(answers).length < quiz.questions?.length) {
            setValidationError('Por favor responde todas las preguntas antes de enviar.');
            return;
        }
        
        setValidationError('');
        router.post(route('student.courses.quiz.attempt', { courseSlug: course.slug, quizId: quiz.id }), {
            answers
        });
    };

    return (
        <div className={`mx-auto py-8 px-4 md:px-8 lg:px-16 lg:py-12 animate-in fade-in duration-700 ${flash?.passed ? 'max-w-6xl' : 'max-w-3xl'}`}>
            {!flash?.passed && (
                <div className="mb-10 text-center">
                    <Award className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-2 tracking-tight leading-tight">{quiz.title}</h1>
                    <p className="text-gray-500">Puntaje mínimo para aprobar: <span className="font-bold text-green-600">{quiz.min_score_to_pass}%</span></p>
                </div>
            )}

            {flash?.error && (
                <div className="mb-8 flex flex-col items-center">
                    <div className="w-full max-w-3xl p-8 rounded-2xl border-2 text-center bg-red-50 border-red-200 text-red-800 animate-in zoom-in shadow-lg">
                        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold mb-3">Acceso Bloqueado</h3>
                        <p className="text-lg font-medium mb-6">{flash.error}</p>
                        <Button className="bg-red-600 hover:bg-red-700 rounded-full px-8" onClick={() => router.get(route('catalog.index'))}>
                            Volver al Catálogo
                        </Button>
                    </div>
                </div>
            )}

            {flash?.success && (
                <div className="mb-8 flex flex-col items-center">
                    {flash.passed ? (
                        <>
                            <Certificate course={course} user={user} score={flash.score} />
                            
                            {flash.already_passed && (
                                <div className="mt-8 mb-6 p-4 bg-green-50 text-green-800 border border-green-200 rounded-xl text-center max-w-2xl">
                                    <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                                    <h3 className="font-bold text-lg">Examen Aprobado</h3>
                                    <p>{flash.success}</p>
                                </div>
                            )}

                            <div className="flex gap-4 mt-4">
                                <Button className="bg-gray-800 hover:bg-gray-900 rounded-full px-8" onClick={() => window.print()}>
                                    Descargar Certificado
                                </Button>
                                <Button className="bg-bex-primary hover:bg-orange-600 rounded-full px-8" onClick={() => router.get(route('catalog.index'))}>
                                    Volver al Catálogo
                                </Button>
                            </div>
                            
                            {!flash.already_passed && (
                                <h2 className="text-2xl font-bold mt-16 mb-4 text-gray-800 self-start">Revisión de tu evaluación</h2>
                            )}
                        </>
                    ) : (
                        <div className="w-full max-w-3xl p-8 rounded-2xl border-2 text-center bg-red-50 border-red-200 text-red-800 animate-in zoom-in shadow-lg">
                            <h3 className="text-2xl font-bold mb-3">No te rindas</h3>
                            <p className="text-lg font-medium mb-6">{flash.success}</p>
                            {!flash.locked && (
                                <Button className="bg-red-600 hover:bg-red-700 rounded-full px-8" onClick={() => router.get(route('student.courses.quiz.show', { courseSlug: course.slug, quizId: quiz.id }))}>
                                    Intentar de nuevo
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            )}

            {!flash?.already_passed && !flash?.locked && (
                <div className="space-y-8">
                    {quiz.questions?.map((question: any, idx: number) => {
                        const isGraded = !!flash?.success;
                        const result = isGraded && flash.results ? flash.results[question.id] : null;
                        
                        return (
                            <div key={question.id} className={`bg-white p-6 md:p-8 rounded-2xl shadow-sm border ${isGraded ? (result?.is_correct ? 'border-green-200' : 'border-red-200') : 'border-gray-100'}`}>
                                <h3 className="text-lg font-bold text-gray-900 mb-6">
                                    <span className={isGraded ? (result?.is_correct ? 'text-green-600' : 'text-red-600') : 'text-green-600'}>{idx + 1}.</span> {question.question_text}
                                </h3>
                                <div className="space-y-3">
                                    {question.options.map((opt: any) => {
                                        let btnClass = 'border-gray-100 bg-white text-gray-700 hover:border-gray-200 hover:bg-gray-50';
                                        
                                        if (isGraded && result) {
                                            if (opt.id == result.correct_answer) {
                                                btnClass = 'border-green-500 bg-green-50 font-bold text-green-900 ring-2 ring-green-200';
                                            } else if (opt.id == result.user_answer && !result.is_correct) {
                                                btnClass = 'border-red-500 bg-red-50 font-bold text-red-900';
                                            } else {
                                                btnClass = 'border-gray-100 opacity-50 cursor-default hover:border-gray-100 hover:bg-white';
                                            }
                                        } else {
                                            if (answers[question.id] === opt.id) {
                                                btnClass = 'border-green-500 bg-green-50/50 font-semibold text-green-900';
                                            }
                                        }
                                        
                                        return (
                                            <button
                                                key={opt.id}
                                                disabled={isGraded}
                                                onClick={() => {
                                                    setAnswers(prev => ({...prev, [question.id]: opt.id}));
                                                    setValidationError('');
                                                }}
                                                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${btnClass} flex justify-between items-center ${isGraded ? 'cursor-default' : ''}`}
                                            >
                                                <span>{opt.text}</span>
                                                {isGraded && result && opt.id == result.correct_answer && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                                                {isGraded && result && opt.id == result.user_answer && !result.is_correct && <X className="h-5 w-5 text-red-600" />}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}

                    {!flash?.success && (
                        <div className="pt-8 flex flex-col items-end">
                            {validationError && (
                                <div className="mb-4 text-red-600 bg-red-50 p-3 rounded-lg border border-red-200 flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
                                    <AlertCircle className="h-5 w-5" />
                                    <span className="font-medium">{validationError}</span>
                                </div>
                            )}
                            <Button onClick={submitQuiz} size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold rounded-full px-12 py-6 text-lg shadow-lg shadow-green-200 hover:scale-105 transition-transform">
                                Enviar Evaluación <CheckCircle2 className="ml-2 h-6 w-6" />
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

function QuestionBlock({ content }: { content: any }) {
    const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    const handleSelect = (idx: number) => {
        if (isCorrect === true) return; // already answered correctly
        setSelectedIdx(idx);
        if (content.correct_index !== undefined) {
            setIsCorrect(idx === content.correct_index);
        }
    };

    return (
        <div className="my-8 bg-gray-50 border border-gray-200 p-6 rounded-2xl">
            <h3 className="font-bold text-gray-900 mb-4">{content.question}</h3>
            <div className="space-y-2">
                {content.options?.map((opt: string, idx: number) => {
                    let baseClass = "p-3 border rounded-lg text-sm transition-colors cursor-pointer ";
                    if (selectedIdx === idx) {
                        if (isCorrect === true) {
                            baseClass += "bg-green-100 border-green-500 text-green-900 font-bold";
                        } else if (isCorrect === false) {
                            baseClass += "bg-red-100 border-red-500 text-red-900 font-bold";
                        } else {
                            baseClass += "bg-blue-50 border-bex-primary text-bex-primary font-bold";
                        }
                    } else {
                        baseClass += "bg-white border-gray-200 text-gray-700 hover:border-bex-primary hover:bg-orange-50";
                    }
                    
                    return (
                        <div 
                            key={idx} 
                            className={baseClass}
                            onClick={() => handleSelect(idx)}
                        >
                            <div className="flex justify-between items-center">
                                <span>{opt}</span>
                                {selectedIdx === idx && isCorrect === true && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                                {selectedIdx === idx && isCorrect === false && <X className="h-4 w-4 text-red-600" />}
                            </div>
                        </div>
                    );
                })}
            </div>
            {isCorrect === true && (
                <div className="mt-4 p-3 bg-green-50 text-green-800 border border-green-200 rounded-lg text-sm font-medium flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" /> ¡Respuesta correcta!
                </div>
            )}
            {isCorrect === false && (
                <div className="mt-4 p-3 bg-red-50 text-red-800 border border-red-200 rounded-lg text-sm font-medium flex items-center gap-2">
                    <X className="h-5 w-5 text-red-600" /> Respuesta incorrecta. Inténtalo de nuevo.
                </div>
            )}
        </div>
    );
}

export default function Viewer({ auth, course, currentLesson, activeQuiz, flash, completedLessons = [] }: PageProps<{ course: any, currentLesson: any, activeQuiz?: any, flash?: any, completedLessons?: number[] }>) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [expandedModules, setExpandedModules] = useState<Record<number, boolean>>(() => {
        // Expand the module of the current lesson by default
        const initial: Record<number, boolean> = {};
        course.modules.forEach((mod: any) => {
            initial[mod.id] = currentLesson && mod.lessons.some((l: any) => l.id === currentLesson.id);
        });
        return initial;
    });

    const toggleModule = (moduleId: number) => {
        setExpandedModules(prev => ({...prev, [moduleId]: !prev[moduleId]}));
    };

    const renderBlock = (block: any) => {
        let content = block.content;
        if (typeof block.content === 'string') {
            try {
                content = JSON.parse(block.content);
            } catch (e) {
                // It's raw text/HTML, not JSON
                content = block.content;
            }
        }

        switch (block.type) {
            case 'TITLE':
            case 'heading':
            case 'heading3':
            case 'heading4':
                return (
                    <h2 key={block.id} className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">
                        {content.text || content}
                    </h2>
                );
            case 'TEXT':
            case 'text':
            case 'rich_text':
            case 'table':
            case 'list':
            case 'ordered_list':
                const htmlContent = typeof content === 'string' 
                    ? content 
                    : (content.html || content.replace(/\n/g, '<br />'));
                return (
                    <div 
                        key={block.id} 
                        className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-bex-primary prose-a:text-bex-primary mb-6 text-gray-700"
                        dangerouslySetInnerHTML={{ __html: htmlContent }}
                    />
                );
            case 'KEY_CONCEPT':
                return (
                    <div key={block.id} className="my-8 bg-blue-50 border-l-4 border-bex-primary p-6 rounded-r-xl shadow-sm">
                        <div className="flex items-start gap-4">
                            <div className="bg-white p-2 rounded-lg shadow-sm text-bex-primary">
                                <BookOpen className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{content.title || 'Concepto Clave'}</h3>
                                <p className="text-gray-700">{content.description || content}</p>
                            </div>
                        </div>
                    </div>
                );
            case 'ACTIVITY':
                return (
                    <div key={block.id} className="my-8 bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-orange-400 group-hover:bg-bex-primary transition-colors"></div>
                        <h3 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <PlayCircle className="h-4 w-4" /> Actividad / Reflexión
                        </h3>
                        <p className="text-gray-800 font-medium text-lg">{content.prompt}</p>
                    </div>
                );
            case 'WARNING':
                return (
                    <div key={block.id} className="my-8 bg-red-50 border border-red-100 p-5 rounded-xl flex items-start gap-3">
                        <AlertCircle className="h-6 w-6 text-red-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-red-800 font-semibold">{content.text}</p>
                        </div>
                    </div>
                );
            case 'QUESTION':
                return <QuestionBlock key={block.id} content={content} />;
            case 'IMAGE':
            case 'image':
                return (
                    <div key={block.id} className="my-8 rounded-2xl overflow-hidden shadow-lg border border-gray-100 group">
                        <img 
                            src={content.url || content} 
                            alt={content.caption || 'Imagen del curso'} 
                            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        {(content.caption || typeof content === 'string') && (
                            <div className="p-3 bg-gray-50 text-center text-sm text-gray-500 border-t">
                                {content.caption || 'Ilustración de la lección'}
                            </div>
                        )}
                    </div>
                );
            case 'video':
                let videoUrl = content;
                if (typeof videoUrl === 'string' && videoUrl.includes('youtube.com/watch?v=')) {
                    videoUrl = videoUrl.replace('watch?v=', 'embed/');
                }
                return (
                    <div key={block.id} className="mb-10 rounded-2xl overflow-hidden shadow-2xl bg-black aspect-video w-full">
                        <iframe 
                            src={videoUrl} 
                            className="w-full h-full border-0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                        ></iframe>
                    </div>
                );
            default:
                return null;
        }
    };

    // Flatten lessons to find next/prev
    const allLessons = course.modules?.flatMap((m: any) => m.lessons) || [];
    let prevLesson = null;
    let nextLesson = null;
    let isLastLesson = false;

    if (currentLesson) {
        const currentIndex = allLessons.findIndex((l: any) => l.id === currentLesson.id);
        if (currentIndex > 0) {
            prevLesson = allLessons[currentIndex - 1];
        }
        if (currentIndex !== -1 && currentIndex < allLessons.length - 1) {
            nextLesson = allLessons[currentIndex + 1];
        }
        if (currentIndex !== -1 && currentIndex === allLessons.length - 1) {
            isLastLesson = true;
        }
    }

    const hasQuizzes = course.quizzes && course.quizzes.length > 0;

    const [isCompleting, setIsCompleting] = useState(false);

    const progressPercentage = allLessons.length > 0 
        ? Math.round((completedLessons.length / allLessons.length) * 100) 
        : 0;

    const handleNext = () => {
        setIsCompleting(true);
        // Mark current lesson as complete, then navigate
        router.post(route('student.courses.lesson.complete', { courseSlug: course.slug, lessonSlug: currentLesson.slug }), {}, {
            preserveScroll: true,
            onSuccess: () => {
                setIsCompleting(false);
                if (nextLesson) {
                    router.visit(route('student.courses.lesson', { courseSlug: course.slug, lessonSlug: nextLesson.slug }));
                } else if (isLastLesson && course.quizzes?.length > 0) {
                    router.visit(route('student.courses.quiz.show', { courseSlug: course.slug, quizId: course.quizzes[0].id }));
                } else {
                    router.visit(route('catalog.index'));
                }
            },
            onError: () => setIsCompleting(false)
        });
    };

    const handlePrev = () => {
        if (prevLesson) {
            router.visit(route('student.courses.lesson', { courseSlug: course.slug, lessonSlug: prevLesson.slug }));
        }
    };

    return (
        <div className="flex h-screen bg-white flex-col md:flex-row overflow-hidden font-sans">
            <Head title={currentLesson ? `${currentLesson.title} - ${course.title}` : course.title} />

            {/* Mobile Header */}
            <div className="md:hidden flex items-center justify-between p-4 bg-white border-b shadow-sm z-20">
                <Link href={route('catalog.show', course.learning_path?.slug || '')} className="text-gray-500 hover:bg-gray-100 p-2 rounded-full">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <h1 className="font-semibold text-gray-900 truncate px-4">{course.title}</h1>
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-500 hover:bg-gray-100 p-2 rounded-full">
                    {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-300 ease-in-out z-30 w-80 bg-gray-50 border-r shadow-2xl md:shadow-none flex flex-col pt-16 md:pt-0`}>
                <div className="p-4 md:p-6 border-b bg-white">
                    <Link href={route('catalog.show', course.learning_path?.slug || '')} className="hidden md:inline-flex items-center text-sm font-medium text-gray-500 hover:text-bex-primary transition-colors mb-4 group">
                        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Volver a la ruta
                    </Link>
                    <h2 className="text-lg font-bold text-gray-900 leading-tight">{course.title}</h2>
                    
                    <div className="mt-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                        <div className="flex justify-between text-xs text-gray-600 mb-2 font-medium">
                            <span>Progreso de estudio</span>
                            <span className="text-bex-primary font-bold">{progressPercentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-gradient-to-r from-bex-primary to-blue-400 h-2 rounded-full transition-all duration-1000" style={{ width: `${progressPercentage}%` }}></div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <div className="p-3">
                        {course.modules?.map((mod: any, mIndex: number) => {
                            const isModuleActive = currentLesson && mod.lessons.some((l: any) => l.id === currentLesson.id);
                            return (
                            <div key={mod.id} className={`mb-3 rounded-xl shadow-sm border overflow-hidden transition-all ${isModuleActive ? 'border-bex-primary ring-1 ring-bex-primary/30 bg-white' : 'bg-white border-gray-100'}`}>
                                <button 
                                    onClick={() => toggleModule(mod.id)}
                                    className={`w-full flex items-center justify-between p-4 transition-colors text-left ${isModuleActive ? 'bg-blue-50/50 hover:bg-blue-100/50' : 'hover:bg-gray-50'}`}
                                >
                                    <div>
                                        <div className={`text-xs font-bold uppercase tracking-wider mb-1 ${isModuleActive ? 'text-bex-primary' : 'text-gray-500'}`}>Módulo {mIndex + 1}</div>
                                        <div className={`text-sm font-semibold ${isModuleActive ? 'text-bex-primary' : 'text-gray-900'}`}>{mod.title}</div>
                                    </div>
                                    {expandedModules[mod.id] ? <ChevronDown className={`h-4 w-4 ${isModuleActive ? 'text-bex-primary' : 'text-gray-400'}`} /> : <ChevronRight className={`h-4 w-4 ${isModuleActive ? 'text-bex-primary' : 'text-gray-400'}`} />}
                                </button>
                                
                                {expandedModules[mod.id] && (
                                    <div className="bg-gray-50 px-2 py-2 space-y-1 border-t border-gray-100">
                                        {mod.lessons?.map((lesson: any, lIndex: number) => {
                                            const isActive = currentLesson && currentLesson.id === lesson.id;
                                            const isCompleted = completedLessons.includes(lesson.id);
                                            return (
                                                <Link 
                                                    key={lesson.id} 
                                                    href={route('student.courses.lesson', { courseSlug: course.slug, lessonSlug: lesson.slug })}
                                                    className={`group flex items-start gap-3 p-3 rounded-lg transition-all ${isActive ? 'bg-white shadow-sm border border-blue-100 ring-1 ring-bex-primary/20' : 'hover:bg-white hover:shadow-sm'}`}
                                                >
                                                    <div className="mt-0.5 shrink-0">
                                                        {isActive ? (
                                                            <PlayCircle className="h-4 w-4 text-bex-primary fill-blue-100" />
                                                        ) : isCompleted ? (
                                                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                                                        ) : (
                                                            <div className="h-4 w-4 rounded-full border-2 border-gray-300 group-hover:border-bex-primary transition-colors"></div>
                                                        )}
                                                    </div>
                                                    <div className={`text-sm ${isActive ? 'font-bold text-bex-primary' : isCompleted ? 'text-gray-500 font-medium' : 'text-gray-600 font-medium group-hover:text-gray-900'}`}>
                                                        {lIndex + 1}. {lesson.title}
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                        {(!mod.lessons || mod.lessons.length === 0) && (
                                            <div className="px-4 py-3 text-xs text-gray-400 italic">Módulo sin lecciones</div>
                                        )}
                                    </div>
                                )}
                            </div>
                            );
                        })}

                        {course.quizzes?.length > 0 && (
                            <div className="mt-6 border-t pt-4">
                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-1">Evaluación Final</h4>
                                {course.quizzes.map((quiz: any) => {
                                    const isQuizActive = activeQuiz && activeQuiz.id === quiz.id;
                                    return (
                                        <Link
                                            key={quiz.id}
                                            href={route('student.courses.quiz.show', { courseSlug: course.slug, quizId: quiz.id })}
                                            className={`group flex items-center gap-3 p-3 rounded-lg transition-all mb-2 ${isQuizActive ? 'bg-green-50 shadow-sm border border-green-200 ring-1 ring-green-500/20' : 'bg-white border border-gray-100 hover:bg-green-50/50'}`}
                                        >
                                            <div className="shrink-0">
                                                <Award className={`h-5 w-5 ${isQuizActive ? 'text-green-600' : 'text-gray-400 group-hover:text-green-500'}`} />
                                            </div>
                                            <div className={`text-sm ${isQuizActive ? 'font-bold text-green-700' : 'text-gray-700 font-medium group-hover:text-green-700'}`}>
                                                {quiz.title}
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto bg-gray-50" id="main-content">
                {activeQuiz ? (
                    <QuizView quiz={activeQuiz} course={course} flash={flash} />
                ) : currentLesson ? (
                    <div className="max-w-4xl mx-auto py-8 px-4 md:px-8 lg:px-16 lg:py-12 animate-in fade-in duration-700">
                        <div className="mb-10">
                            <div className="flex items-center gap-2 text-sm text-bex-primary font-bold mb-3 uppercase tracking-wider">
                                <span>{currentLesson.module?.title || 'Contenido'}</span>
                            </div>
                            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">{currentLesson.title}</h1>
                        </div>

                        <div className="content-blocks">
                            {currentLesson.content_blocks?.length > 0 ? (
                                currentLesson.content_blocks.map((block: any) => renderBlock(block))
                            ) : (
                                <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                                    <BookOpen className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                                    <h3 className="text-xl font-bold text-gray-900">Lección en construcción</h3>
                                    <p className="text-gray-500 mt-2">El instructor aún no ha agregado contenido a esta lección.</p>
                                </div>
                            )}
                        </div>
                        
                        {/* Next / Previous Buttons */}
                        <div className="mt-16 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
                            {prevLesson ? (
                                <Button onClick={handlePrev} variant="outline" size="lg" className="text-gray-600 w-full sm:w-auto rounded-full font-semibold px-8">
                                    <ArrowLeft className="mr-2 h-5 w-5" /> Repasar lección anterior
                                </Button>
                            ) : (
                                <div></div>
                            )}
                            
                            <Button onClick={handleNext} disabled={isCompleting} size="lg" className="bg-bex-primary hover:bg-blue-800 gap-2 w-full sm:w-auto rounded-full font-bold shadow-lg shadow-blue-200 hover:shadow-xl transition-all hover:-translate-y-0.5 px-8">
                                {isLastLesson ? (hasQuizzes ? 'Ir a Evaluación' : 'Completar Curso') : 'Completar y Continuar'} <CheckCircle2 className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8 animate-in zoom-in duration-500">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-50 text-bex-primary rounded-full flex items-center justify-center mb-6 shadow-inner">
                            <BookOpen className="h-10 w-10" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Bienvenido a {course.title}</h2>
                        <p className="text-gray-500 text-lg max-w-md mb-8 leading-relaxed">
                            Selecciona una lección del menú lateral para comenzar tu experiencia de aprendizaje en BEX Academy.
                        </p>
                        <Button size="lg" className="bg-bex-primary hover:bg-blue-800 md:hidden rounded-full font-bold shadow-lg" onClick={() => setSidebarOpen(true)}>
                            Ver temario del curso
                        </Button>
                    </div>
                )}
            </div>

            {/* Overlay for mobile sidebar */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-20 md:hidden transition-opacity"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}
        </div>
    );
}
