import BexLayout from '@/Layouts/BexLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Activity, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function DiagnosticIndex({ auth, test, previousResult }: PageProps<{ test: any, previousResult: any }>) {
    return (
        <BexLayout user={auth.user}>
            <Head title="Centro de Diagnóstico" />

            <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                
                {/* Hero Section */}
                <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="inline-flex items-center justify-center p-4 bg-orange-100 rounded-full mb-6">
                        <Activity className="h-10 w-10 text-bex-primary" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
                        Centro de <span className="text-bex-primary">Diagnóstico</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
                        Evalúa la madurez de tu empresa, descubre áreas de mejora y recibe recomendaciones 
                        automáticas de capacitación para tu equipo.
                    </p>
                </div>

                {!test ? (
                    <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center shadow-sm">
                        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">No hay diagnósticos disponibles</h3>
                        <p className="text-gray-500">
                            Actualmente no tenemos ninguna evaluación activa. Por favor, revisa más tarde.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        {/* Start Test Card */}
                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-xl shadow-gray-200/50 flex flex-col relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                            
                            <div className="flex-1 relative z-10">
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">{test.title}</h2>
                                <p className="text-gray-600 mb-6 line-clamp-3">
                                    {test.description || 'Comienza esta evaluación para medir el estado actual de tu empresa y obtener una ruta de acción personalizada.'}
                                </p>
                                
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-center text-sm text-gray-600">
                                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-3" />
                                        Evaluación integral de 360°
                                    </li>
                                    <li className="flex items-center text-sm text-gray-600">
                                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-3" />
                                        Reporte de madurez instantáneo
                                    </li>
                                    <li className="flex items-center text-sm text-gray-600">
                                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-3" />
                                        Recomendación de cursos BEX
                                    </li>
                                </ul>
                            </div>

                            <Link href={route('diagnostic.test', test.slug)} className="relative z-10">
                                <Button size="lg" className="w-full bg-bex-primary hover:bg-orange-600 text-lg py-6 rounded-xl shadow-lg shadow-orange-200">
                                    {previousResult ? 'Volver a Evaluar' : 'Comenzar Diagnóstico'} 
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                        </div>

                        {/* Previous Results Card */}
                        <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden">
                            {!previousResult ? (
                                <div className="text-center relative z-10">
                                    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto flex items-center justify-center mb-4">
                                        <Activity className="h-8 w-8 text-gray-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Tu Historial</h3>
                                    <p className="text-gray-500">
                                        Aún no has realizado ninguna evaluación. Completa tu primer diagnóstico para ver los resultados aquí.
                                    </p>
                                </div>
                            ) : (
                                <div className="relative z-10">
                                    <div className="mb-6">
                                        <span className="bg-blue-100 text-bex-primary text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                                            Último Resultado
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-extrabold text-gray-900 mb-2">
                                        Nivel: <span className="text-bex-primary">{previousResult.maturity_level}</span>
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Puntaje obtenido: <strong>{previousResult.total_score}</strong> pts.
                                        Realizado el {new Date(previousResult.created_at).toLocaleDateString()}.
                                    </p>
                                    
                                    <Link href={route('diagnostic.result', previousResult.id)}>
                                        <Button variant="outline" className="w-full text-bex-primary border-bex-primary hover:bg-orange-50 rounded-xl py-6">
                                            Ver Reporte Detallado
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>

                    </div>
                )}
            </div>
        </BexLayout>
    );
}
