// @ts-nocheck
import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { ArrowLeft, Plus, Trash2, GripVertical, CheckCircle2 } from 'lucide-react';
import Modal from '@/Components/Modal';

export default function DiagnosticBuilder({ diagnosticTest }) {
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
    const [isOptionModalOpen, setIsOptionModalOpen] = useState(false);
    const [activeQuestionId, setActiveQuestionId] = useState(null);
    
    const [qFormData, setQFormData] = useState({ question_text: '', category: '' });
    const [optFormData, setOptFormData] = useState({ option_text: '', score_value: 0 });

    const submitQuestion = (e) => {
        e.preventDefault();
        router.post(route('admin.diagnostic.questions.store', diagnosticTest.id), qFormData, {
            onSuccess: () => {
                setIsQuestionModalOpen(false);
                setQFormData({ question_text: '', category: '' });
            }
        });
    };

    const submitOption = (e) => {
        e.preventDefault();
        router.post(route('admin.diagnostic.options.store', activeQuestionId), optFormData, {
            onSuccess: () => {
                setIsOptionModalOpen(false);
                setOptFormData({ option_text: '', score_value: 0 });
            }
        });
    };

    const deleteQuestion = (id) => {
        if(confirm('¿Eliminar pregunta?')) {
            router.delete(route('admin.diagnostic.questions.destroy', id));
        }
    }

    const deleteOption = (id) => {
        if(confirm('¿Eliminar opción?')) {
            router.delete(route('admin.diagnostic.options.destroy', id));
        }
    }

    const openOptionModal = (questionId) => {
        setActiveQuestionId(questionId);
        setIsOptionModalOpen(true);
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-4">
                    <Link href={route('admin.diagnostic.tests.index')} className="text-gray-500 hover:text-gray-700">
                        <ArrowLeft size={20} />
                    </Link>
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">Constructor: {diagnosticTest.title}</h2>
                </div>
            }
        >
            <Head title={`Constructor: ${diagnosticTest.title}`} />

            <div className="py-12 max-w-5xl mx-auto sm:px-6 lg:px-8">
                
                <div className="bg-white shadow-sm rounded-xl border border-gray-200 overflow-hidden mb-8 p-6">
                    <p className="text-gray-600 mb-6">{diagnosticTest.description}</p>
                    
                    <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                        <h3 className="text-lg font-bold text-gray-900">Preguntas de Evaluación</h3>
                        <button
                            onClick={() => setIsQuestionModalOpen(true)}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2 text-sm font-medium"
                        >
                            <Plus size={16} />
                            Añadir Pregunta
                        </button>
                    </div>

                    <div className="mt-6 space-y-6">
                        {diagnosticTest.questions.map((question, index) => (
                            <div key={question.id} className="border border-gray-200 rounded-lg bg-gray-50/50 p-5">
                                <div className="flex gap-4">
                                    <div className="mt-1 text-gray-400 cursor-move"><GripVertical size={20} /></div>
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1 block">
                                                    Pregunta {index + 1} {question.category ? `• ${question.category}` : ''}
                                                </span>
                                                <h4 className="text-base font-medium text-gray-900">{question.question_text}</h4>
                                            </div>
                                            <button onClick={() => deleteQuestion(question.id)} className="text-gray-400 hover:text-red-500">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div className="mt-4 space-y-2">
                                            {question.options.map(opt => (
                                                <div key={opt.id} className="flex items-center justify-between bg-white border border-gray-200 rounded p-3 text-sm">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-4 w-4 rounded-full border-2 border-gray-300"></div>
                                                        <span className="text-gray-700">{opt.option_text}</span>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-medium text-xs">
                                                            +{opt.score_value} pts
                                                        </span>
                                                        <button onClick={() => deleteOption(opt.id)} className="text-gray-300 hover:text-red-500">
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        <button 
                                            onClick={() => openOptionModal(question.id)}
                                            className="mt-4 text-sm text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1"
                                        >
                                            <Plus size={14} /> Añadir opción
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {diagnosticTest.questions.length === 0 && (
                            <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                <p className="text-gray-500">Aún no hay preguntas. Añade la primera pregunta para comenzar.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Question Modal */}
            <Modal show={isQuestionModalOpen} onClose={() => setIsQuestionModalOpen(false)}>
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Añadir Pregunta</h2>
                    <form onSubmit={submitQuestion} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Texto de la Pregunta</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={qFormData.question_text}
                                onChange={e => setQFormData({ ...qFormData, question_text: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Categoría (Opcional)</label>
                            <input
                                type="text"
                                placeholder="Ej: Finanzas, Procesos, Cultura"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={qFormData.category}
                                onChange={e => setQFormData({ ...qFormData, category: e.target.value })}
                            />
                        </div>
                        <div className="mt-6 flex justify-end gap-3">
                            <button type="button" onClick={() => setIsQuestionModalOpen(false)} className="bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-md">Cancelar</button>
                            <button type="submit" className="bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 rounded-md">Guardar</button>
                        </div>
                    </form>
                </div>
            </Modal>

            {/* Option Modal */}
            <Modal show={isOptionModalOpen} onClose={() => setIsOptionModalOpen(false)}>
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Añadir Opción de Respuesta</h2>
                    <form onSubmit={submitOption} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Texto de la Opción</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={optFormData.option_text}
                                onChange={e => setOptFormData({ ...optFormData, option_text: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Valor (Puntos)</label>
                            <input
                                type="number"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={optFormData.score_value}
                                onChange={e => setOptFormData({ ...optFormData, score_value: Number(e.target.value) })}
                                required
                            />
                            <p className="text-xs text-gray-500 mt-1">Cuántos puntos suma esta respuesta al nivel de madurez.</p>
                        </div>
                        <div className="mt-6 flex justify-end gap-3">
                            <button type="button" onClick={() => setIsOptionModalOpen(false)} className="bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-300 rounded-md">Cancelar</button>
                            <button type="submit" className="bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 rounded-md">Guardar</button>
                        </div>
                    </form>
                </div>
            </Modal>

        </AuthenticatedLayout>
    );
}
