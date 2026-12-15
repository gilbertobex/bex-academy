import { PageProps } from '@/types';
import { Award, Download } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function ViewCertifications({ certifications }: { certifications: any[] }) {
    return (
        <section>
            <header>
                <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    Mis Certificaciones
                </h2>

                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Aquí puedes ver los certificados de los cursos que has aprobado.
                </p>
            </header>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications && certifications.length > 0 ? (
                    certifications.map((attempt: any) => (
                        <div key={attempt.id} className="border border-gray-200 p-4 rounded-xl flex items-start gap-4 hover:border-bex-primary transition-colors bg-gray-50 dark:bg-gray-700/50">
                            <div className="bg-yellow-100 p-3 rounded-full text-yellow-600 shrink-0">
                                <Award className="h-6 w-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 dark:text-gray-100 line-clamp-2">
                                    {attempt.quiz?.course?.learning_path?.title || attempt.quiz?.course?.title || 'Curso Finalizado'}
                                </h3>
                                <p className="text-xs text-gray-500 mt-1 font-mono">
                                    Aprobado el {new Date(attempt.completed_at).toLocaleDateString()} • {attempt.score}%
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-8 text-center text-gray-500 border border-dashed border-gray-300 rounded-xl">
                        <Award className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                        <p>Aún no tienes certificaciones.</p>
                        <p className="text-sm mt-1">Completa rutas de aprendizaje y aprueba las evaluaciones para obtenerlas.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
