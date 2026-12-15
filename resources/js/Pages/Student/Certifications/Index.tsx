import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import Certificate from '@/Components/Certificate';
import { Info, Award, CheckCircle2, Download, ExternalLink, Maximize2, Loader2, Trophy } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/Components/ui/dialog";
import { useState } from 'react';
import html2canvas from 'html2canvas';

import jsPDF from 'jspdf';

export default function Index({ auth, certifications, gamification }: PageProps<{ certifications: any[], gamification: any }>) {
    const user = auth.user;
    const internalRanks = [
        { xp: '0 - 99', name: 'Novato' },
        { xp: '100 - 299', name: 'Aprendiz' },
        { xp: '300 - 499', name: 'Consultor Junior' },
        { xp: '500 - 999', name: 'Consultor BEX' },
        { xp: '1000+', name: 'Experto BEX' },
    ];

    const externalRanks = [
        { xp: '0 - 99', name: 'Principiante' },
        { xp: '100 - 299', name: 'Explorador BEX' },
        { xp: '300 - 499', name: 'Usuario Avanzado' },
        { xp: '500 - 999', name: 'Especialista BEX' },
        { xp: '1000+', name: 'BEX Master' },
    ];

    const ranksList = user.type === 'INTERNAL' ? internalRanks : externalRanks;
    const [isDownloading, setIsDownloading] = useState<number | null>(null);

    const handleDownload = async (e: React.MouseEvent, attemptId: number, title: string) => {
        e.preventDefault();
        e.stopPropagation();
        
        setIsDownloading(attemptId);
        try {
            const element = document.getElementById(`certificate-export-${attemptId}`);
            if (!element) return;
            
            const canvas = await html2canvas(element, {
                scale: 2, // Alta resolución
                useCORS: true,
                backgroundColor: '#ffffff',
                width: 900,
                height: 636
            });
            
            const imgData = canvas.toDataURL('image/png');
            
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'pt',
                format: 'a4'
            });
            
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            
            // Forzar descarga con Data URI
            const pdfBase64 = pdf.output('datauristring');
            const link = document.createElement('a');
            link.href = pdfBase64;
            link.download = `Certificado_BEX_${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
            
            document.body.appendChild(link);
            link.click();
            
            setTimeout(() => {
                document.body.removeChild(link);
            }, 500);
            
        } catch (error) {
            console.error("Error downloading certificate:", error);
            alert("Ocurrió un error al generar el PDF del certificado.");
        } finally {
            setIsDownloading(null);
        }
    };

    return (
        <BexLayout
            user={auth.user}
            header={
                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="relative overflow-hidden bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 sm:p-10 shadow-lg text-white flex-1">
                        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-bex-primary/20 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm font-semibold mb-4 backdrop-blur-sm border border-white/10">
                                <Award className="h-4 w-4 text-yellow-400" />
                                Mi Perfil Profesional
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                                Logros y Certificaciones
                            </h2>
                            <p className="text-gray-400 max-w-2xl text-lg">
                                Tu crecimiento profesional, respaldado por tus logros. Visualiza y descarga los certificados de tus cursos completados exitosamente.
                            </p>
                        </div>
                    </div>

                    {/* Gamification Rank Card */}
                    {gamification && (
                        <div className="lg:w-80 flex-shrink-0 relative bg-gradient-to-b from-[#1c222b] to-[#12161c] rounded-3xl p-6 sm:p-8 shadow-xl text-white border border-gray-800/50 flex flex-col justify-center">
                            <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none z-0">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-bex-primary/10 rounded-full blur-2xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
                            </div>
                            
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-bex-primary flex items-center justify-center shadow-lg shadow-orange-500/20">
                                    <Trophy className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Tu Rango Actual</p>
                                        <div className="relative group">
                                            <Info className="w-3.5 h-3.5 text-gray-400 cursor-help hover:text-orange-400 transition-colors" />
                                            <div className="absolute top-full mt-2 right-0 w-60 bg-gray-900 text-white text-sm rounded-xl shadow-2xl p-4 border border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                                <h4 className="font-bold text-orange-400 mb-2 border-b border-gray-700 pb-2">Sistema de Rangos</h4>
                                                <ul className="space-y-1.5">
                                                    {ranksList.map((r, i) => (
                                                        <li key={i} className="flex justify-between items-center text-xs">
                                                            <span className="text-gray-400 font-mono">{r.xp}</span>
                                                            <span className={r.name === gamification.rank ? 'font-bold text-orange-400' : 'font-medium ml-2 text-right'}>{r.name}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-white leading-tight">{gamification.rank}</h3>
                                </div>
                            </div>
                            
                            <div className="space-y-2 relative z-10">
                                <div className="flex justify-between text-xs font-bold">
                                    <span className="text-bex-primary flex items-center gap-1">
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" /></svg>
                                        {gamification.points} XP
                                    </span>
                                    <span className="text-gray-500">Prox: {gamification.nextLevelPoints} XP</span>
                                </div>
                                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-gradient-to-r from-orange-500 to-bex-primary rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: `${gamification.levelProgress}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            }
        >
            <Head title="Mis Certificaciones" />

            <div className="py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mx-auto max-w-7xl space-y-8">
                    
                    {certifications && certifications.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {certifications.map((attempt) => {
                                const title = attempt.quiz?.course?.learning_path?.title || attempt.quiz?.course?.title || 'Curso Finalizado';
                                const date = new Date(attempt.completed_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();
                                
                                return (
                                <div key={attempt.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-300 relative">
                                    
                                    {/* Hidden full-size certificate for html2canvas export */}
                                    <div className="fixed top-[200vh] left-[200vw] pointer-events-none">
                                        <div id={`certificate-export-${attempt.id}`} className="w-[900px] h-[636px] bg-white flex items-center justify-center p-0 m-0">
                                            <Certificate 
                                                course={attempt.quiz?.course} 
                                                user={attempt.user || auth.user} 
                                                score={attempt.score} 
                                            />
                                        </div>
                                    </div>

                                    {/* Modal Trigger for Certificate Preview */}
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <div className="relative h-56 bg-gray-100 cursor-pointer overflow-hidden flex items-center justify-center border-b border-gray-100">
                                                {/* Dark Overlay on Hover */}
                                                <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/60 transition-colors duration-300 z-20 flex items-center justify-center">
                                                    <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex flex-col items-center text-white">
                                                        <Maximize2 className="h-8 w-8 mb-2" />
                                                        <span className="font-bold tracking-wider text-sm">VER CERTIFICADO</span>
                                                    </div>
                                                </div>
                                                
                                                {/* Scaled Certificate for thumbnail using correct dimensional wrapping */}
                                                <div className="w-[225px] h-[159px] relative transform transition-transform duration-500 group-hover:scale-110 z-10">
                                                    <div className="absolute top-0 left-0 w-[900px] h-[636px] origin-top-left scale-[0.25] pointer-events-none shadow-xl bg-white rounded-lg overflow-hidden">
                                                        <Certificate 
                                                            course={attempt.quiz?.course} 
                                                            user={attempt.user || auth.user} 
                                                            score={attempt.score} 
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-[900px] w-[95vw] p-0 overflow-hidden bg-transparent border-none shadow-none flex justify-center items-center [&>button]:bg-gray-900 [&>button]:text-white [&>button]:hover:bg-gray-800 [&>button]:opacity-100 [&>button]:rounded-full [&>button]:w-10 [&>button]:h-10 [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:z-[100] [&>button]:right-4 [&>button]:top-4 [&>button]:shadow-xl [&>button]:border [&>button]:border-gray-700">
                                            <div className="relative w-full rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                                                <Certificate 
                                                    course={attempt.quiz?.course} 
                                                    user={attempt.user || auth.user} 
                                                    score={attempt.score} 
                                                />
                                            </div>
                                        </DialogContent>
                                    </Dialog>

                                    {/* Card Content */}
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex items-center gap-2 mb-3">
                                            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-bold">
                                                <CheckCircle2 className="w-3 h-3 mr-1" /> COMPLETADO
                                            </Badge>
                                            <Badge variant="outline" className="text-gray-500 border-gray-200">
                                                {attempt.score}% APROBADO
                                            </Badge>
                                        </div>
                                        
                                        <h3 className="font-extrabold text-lg text-gray-900 leading-tight mb-2 line-clamp-2 flex-1">
                                            {title}
                                        </h3>
                                        
                                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                                            <span className="text-xs font-bold text-gray-400">
                                                {date}
                                            </span>
                                            
                                            <div className="flex items-center gap-2">
                                                <Button size="sm" variant="ghost" className="text-gray-500 hover:text-bex-primary hover:bg-orange-50 h-8 px-2" onClick={() => window.open(route('student.courses.quiz.show', { courseSlug: attempt.quiz.course.slug, quizId: attempt.quiz.id }), '_blank')} title="Ver Evaluación">
                                                    <ExternalLink className="w-4 h-4" />
                                                </Button>
                                                
                                                <Button 
                                                    size="sm" 
                                                    variant="ghost" 
                                                    className="text-gray-500 hover:text-bex-primary hover:bg-orange-50 h-8 px-2" 
                                                    title="Descargar Certificado"
                                                    onClick={(e) => handleDownload(e, attempt.id, title)}
                                                    disabled={isDownloading === attempt.id}
                                                >
                                                    {isDownloading === attempt.id ? (
                                                        <Loader2 className="w-4 h-4 animate-spin text-bex-primary" />
                                                    ) : (
                                                        <Download className="w-4 h-4" />
                                                    )}
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-gray-200 p-16 flex flex-col items-center justify-center text-center shadow-sm">
                            <div className="text-6xl mb-6">🎓</div>
                            <h3 className="text-2xl font-extrabold text-gray-900 mb-3 tracking-tight">Aún no tienes certificaciones</h3>
                            <p className="text-gray-500 text-lg max-w-md mb-8">
                                Completa tus rutas de aprendizaje para comenzar a construir tu perfil profesional en BEX Academy.
                            </p>
                            <Button className="bg-bex-primary hover:bg-orange-600 text-white font-bold rounded-xl px-8 h-12" onClick={() => window.location.href = route('catalog.index')}>
                                Explorar Rutas
                            </Button>
                        </div>
                    )}
                    
                </div>
            </div>
        </BexLayout>
    );
}
