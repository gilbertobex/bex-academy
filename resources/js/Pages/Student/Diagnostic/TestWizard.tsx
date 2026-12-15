import BexLayout from '@/Layouts/BexLayout';
import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import { ArrowRight, ArrowLeft, Activity, CheckCircle2 } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function TestWizard({ auth, test }: PageProps<{ test: any }>) {
    const questions = test.questions || [];
    
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isLastStep = currentStep === questions.length - 1;
    const progressPercentage = questions.length > 0 ? Math.round(((currentStep + 1) / questions.length) * 100) : 0;

    const handleSelectOption = (questionId: number, optionId: number) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: optionId
        }));
    };

    const handleNext = () => {
        if (!answers[questions[currentStep].id]) {
            alert('Por favor selecciona una respuesta para continuar.');
            return;
        }

        if (isLastStep) {
            submitTest();
        } else {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const submitTest = () => {
        setIsSubmitting(true);
        router.post(route('diagnostic.submit', test.slug), {
            answers
        });
    };

    if (questions.length === 0) {
        return (
            <BexLayout user={auth.user}>
                <div className="max-w-3xl mx-auto py-12 px-4 text-center">
                    <h2 className="text-2xl font-bold">Este diagnóstico no tiene preguntas configuradas.</h2>
                </div>
            </BexLayout>
        );
    }

    const currentQuestion = questions[currentStep];

    return (
        <BexLayout user={auth.user}>
            <Head title={`Evaluación: ${test.title}`} />

            <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                
                {/* Header & Progress */}
                <div className="mb-12">
                    <div className="flex justify-between items-center mb-4 text-sm font-medium text-gray-500">
                        <span className="bg-orange-100 text-bex-primary px-3 py-1 rounded-full uppercase tracking-wider text-xs font-bold">
                            {currentQuestion.category || 'General'}
                        </span>
                        <span>Pregunta {currentStep + 1} de {questions.length}</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2 overflow-hidden">
                        <div 
                            className="bg-bex-primary h-2 rounded-full transition-all duration-500 ease-out" 
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Question Box */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 min-h-[400px] flex flex-col animate-in slide-in-from-right-8 duration-300">
                    
                    <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8 leading-tight">
                            {currentQuestion.question_text}
                        </h2>

                        <div className="space-y-4">
                            {currentQuestion.options?.map((option: any) => {
                                const isSelected = answers[currentQuestion.id] === option.id;
                                
                                return (
                                    <button
                                        key={option.id}
                                        onClick={() => handleSelectOption(currentQuestion.id, option.id)}
                                        className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex justify-between items-center group
                                            ${isSelected 
                                                ? 'border-bex-primary bg-orange-50/50 shadow-sm ring-1 ring-bex-primary/20' 
                                                : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                                            }
                                        `}
                                    >
                                        <span className={`text-lg ${isSelected ? 'font-bold text-bex-primary' : 'font-medium text-gray-700'}`}>
                                            {option.option_text}
                                        </span>
                                        
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors
                                            ${isSelected ? 'border-bex-primary bg-bex-primary' : 'border-gray-300 group-hover:border-gray-400'}
                                        `}>
                                            {isSelected && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
                        <Button 
                            onClick={handlePrev} 
                            disabled={currentStep === 0 || isSubmitting}
                            variant="outline" 
                            size="lg"
                            className="rounded-xl px-6 text-gray-600 border-gray-200 hover:bg-gray-50"
                        >
                            <ArrowLeft className="mr-2 h-5 w-5" /> Anterior
                        </Button>

                        <Button 
                            onClick={handleNext} 
                            disabled={isSubmitting}
                            size="lg"
                            className={`rounded-xl px-8 shadow-md ${isLastStep ? 'bg-green-600 hover:bg-green-700 shadow-green-200' : 'bg-bex-primary hover:bg-orange-600 shadow-orange-200'}`}
                        >
                            {isLastStep ? (
                                <>Finalizar Diagnóstico <CheckCircle2 className="ml-2 h-5 w-5" /></>
                            ) : (
                                <>Siguiente <ArrowRight className="ml-2 h-5 w-5" /></>
                            )}
                        </Button>
                    </div>

                </div>

            </div>
        </BexLayout>
    );
}
