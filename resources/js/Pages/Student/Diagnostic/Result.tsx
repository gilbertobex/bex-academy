import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Activity, BookOpen, ArrowRight, Award, ChevronRight, Download } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function DiagnosticResult({ auth, result }: PageProps<{ result: any }>) {
    const test = result.test;
    const path = result.recommended_path;

    // A simple visual indicator for maturity level
    const getLevelColor = (level: string) => {
        if (level === 'Básico') return 'text-red-500 bg-red-50 border-red-200';
        if (level === 'Intermedio') return 'text-orange-500 bg-orange-50 border-orange-200';
        if (level === 'Avanzado') return 'text-green-500 bg-green-50 border-green-200';
        return 'text-bex-primary bg-blue-50 border-blue-200';
    };

    const getLevelProgress = (level: string) => {
        if (level === 'Básico') return 'w-1/3 bg-red-500';
        if (level === 'Intermedio') return 'w-2/3 bg-orange-500';
        if (level === 'Avanzado') return 'w-full bg-green-500';
        return 'w-1/2 bg-bex-primary';
    };

    return (
        <BexLayout user={auth.user}>
            <Head title="Resultados del Diagnóstico" />

            <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="flex items-center gap-3 mb-8">
                    <Link href={route('diagnostic.index')} className="text-gray-500 hover:text-bex-primary font-medium flex items-center">
                        <Activity className="h-4 w-4 mr-1" /> Diagnósticos
                    </Link>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-900 font-bold">Resultados: {test?.title}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Score & Level Card */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50 p-8 text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-bex-primary to-orange-400"></div>
                            
                            <h2 className="text-lg font-bold text-gray-500 uppercase tracking-wider mb-6">Nivel de Madurez</h2>
                            
                            <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full border-4 mb-6 ${getLevelColor(result.maturity_level).split(' ')[0].replace('text-', 'border-')}`}>
                                <div className="text-center">
                                    <span className="block text-4xl font-extrabold text-gray-900">{result.total_score}</span>
                                    <span className="block text-xs text-gray-500 font-bold">PUNTOS</span>
                                </div>
                            </div>
                            
                            <h3 className={`text-3xl font-extrabold mb-4 ${getLevelColor(result.maturity_level).split(' ')[0]}`}>
                                {result.maturity_level}
                            </h3>
                            
                            <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
                                <div className={`h-3 rounded-full ${getLevelProgress(result.maturity_level)}`}></div>
                            </div>
                            <div className="flex justify-between text-xs font-bold text-gray-400">
                                <span>Básico</span>
                                <span>Avanzado</span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3">
                            <Button variant="outline" className="w-full py-6 rounded-xl border-gray-300 text-gray-700 bg-white hover:bg-gray-50 font-bold">
                                <Download className="h-5 w-5 mr-2" /> Descargar PDF
                            </Button>
                        </div>
                    </div>

                    {/* Recommendation Card */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 h-full flex flex-col">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-blue-100 text-bex-primary rounded-xl">
                                    <Award className="h-6 w-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">Plan de Acción Sugerido</h2>
                            </div>

                            <div className="prose prose-lg text-gray-600 mb-8 max-w-none">
                                <p>
                                    Basado en los resultados de tu evaluación, hemos detectado áreas de oportunidad en la adopción de herramientas y procesos internos. 
                                    Para cerrar esta brecha y llevar a tu equipo al siguiente nivel, nuestro algoritmo recomienda que tu empresa complete la siguiente ruta de aprendizaje:
                                </p>
                            </div>

                            {path ? (
                                <div className="mt-auto bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 group hover:border-bex-primary transition-colors">
                                    <div className="w-24 h-24 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center shrink-0">
                                        <BookOpen className="h-10 w-10 text-bex-primary" />
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <span className="bg-orange-100 text-bex-primary text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full mb-3 inline-block">
                                            Ruta Recomendada
                                        </span>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-bex-primary transition-colors">{path.title}</h3>
                                        <p className="text-gray-600 line-clamp-2">{path.description}</p>
                                    </div>
                                    <div className="shrink-0 w-full md:w-auto">
                                        <Link href={route('catalog.show', path.slug)}>
                                            <Button size="lg" className="w-full bg-bex-primary hover:bg-orange-600 rounded-xl py-6 shadow-lg shadow-orange-200">
                                                Ver Ruta <ArrowRight className="ml-2 h-5 w-5" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-auto bg-gray-50 border border-dashed border-gray-300 rounded-2xl p-8 text-center">
                                    <BookOpen className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                                    <h3 className="text-lg font-bold text-gray-900">No hay rutas disponibles</h3>
                                    <p className="text-gray-500">Actualmente no tenemos una ruta específica para recomendarte.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </BexLayout>
    );
}
