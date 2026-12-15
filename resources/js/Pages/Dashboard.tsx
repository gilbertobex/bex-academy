import BexLayout from '@/Layouts/BexLayout';
import { PageProps } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { PlayCircle, CheckCircle2, Award, BookOpen, BarChart3, Code, HelpCircle, Trophy, Zap, Target, Info } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function Dashboard({ progressPercentage = 0, completedCoursesCount = 0, gamification = { points: 0, rank: 'Novato', nextLevelPoints: 100, levelProgress: 0 } }) {
    const user = usePage().props.auth.user;
    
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
    
    return (
        <BexLayout user={user}>
            <Head title="Dashboard" />
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
                {/* Welcome Section */}
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 relative">
                    {/* Background effects */}
                    <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none z-0">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-bex-primary/10 to-orange-400/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-8 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex-1">
                            <h3 className="text-sm font-bold text-bex-primary uppercase tracking-wider mb-2">BEX Academy</h3>
                            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                                Hola, {user.name.split(' ')[0]} <span className="inline-block animate-wave">👋</span>
                            </h1>
                            <p className="mt-2 text-lg text-gray-600 max-w-2xl">
                                Tu conocimiento impulsa a la empresa. Continúa tu camino de aprendizaje y conviértete en un experto BEX.
                            </p>
                        </div>

                        {/* Gamification Badge */}
                        <div className="flex-shrink-0 bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700 w-full md:w-auto sm:min-w-[280px]">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-bex-primary flex items-center justify-center shadow-lg shadow-orange-500/30">
                                    <Trophy className="text-white w-7 h-7" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Tu Rango Actual</p>
                                        <div className="relative group">
                                            <Info className="w-4 h-4 text-gray-400 cursor-help hover:text-orange-400 transition-colors" />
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
                                    <h3 className="text-2xl font-bold text-white leading-tight">{gamification.rank}</h3>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="text-white flex items-center gap-1"><Zap size={14} className="text-yellow-400" /> {gamification.points} XP</span>
                                    <span className="text-gray-400">Prox: {gamification.nextLevelPoints} XP</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-2">
                                    <div className="bg-gradient-to-r from-orange-400 to-bex-primary h-2 rounded-full shadow-[0_0_10px_rgba(231,90,38,0.5)] transition-all duration-1000" style={{ width: `${gamification.levelProgress}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (Main Focus) */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Hero Course Card */}
                        <section>
                            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-1">Tu Próxima Formación</h2>
                            <div className="bg-[#252525] rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 z-0"></div>
                                <div className="absolute top-0 right-0 w-64 h-64 bg-bex-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-bex-primary/30 transition-colors duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-400 text-xs font-bold uppercase tracking-wider mb-6 border border-white/10 backdrop-blur-sm">
                                        <BookOpen className="w-3 h-3" /> Bex Onboarding — Consultor
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Curso 1: Bienvenido a BEX</h3>
                                    <p className="text-gray-400 mb-8 max-w-lg text-sm">
                                        Inmersión en la cultura, valores y el rol del consultor de implementación en BEX Soluciones.
                                    </p>
                                    
                                    <div className="flex flex-col sm:flex-row items-center gap-6 justify-between">
                                        <div className="w-full">
                                            <div className="flex justify-between text-xs text-gray-400 mb-2 font-medium">
                                                <span>Progreso general</span>
                                                <span>{progressPercentage}%</span>
                                            </div>
                                            <div className="w-full bg-gray-700 rounded-full h-2">
                                                <div className="bg-bex-primary h-2 rounded-full shadow-[0_0_10px_rgba(231,90,38,0.5)] transition-all duration-1000" style={{ width: `${progressPercentage}%` }}></div>
                                            </div>
                                        </div>
                                        <Link href={route('student.courses.show', 'fundamentos-bex-solutions')} className="w-full sm:w-auto shrink-0">
                                            <Button className="w-full bg-bex-primary hover:bg-orange-600 text-white font-bold rounded-full px-8 py-6 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:-translate-y-0.5 border-0 text-sm">
                                                Continuar formación <PlayCircle className="ml-2 h-4 w-4" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Routes / Recommended */}
                        <section>
                            <div className="flex justify-between items-end mb-4 px-1">
                                <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Rutas de Aprendizaje</h2>
                                <Link href={route('catalog.index')} className="text-bex-primary text-sm font-bold hover:underline">Ver todas</Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Link href={route('catalog.index')} className="bg-white p-5 rounded-2xl border border-gray-100 hover:border-bex-primary hover:shadow-md transition-all group flex items-center gap-4">
                                    <div className="bg-orange-50 p-3 rounded-xl text-bex-primary group-hover:scale-110 transition-transform">
                                        <Target className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 group-hover:text-bex-primary transition-colors">Onboarding Consultor</h4>
                                        <p className="text-xs text-gray-500 mt-1">Ruta obligatoria asignada</p>
                                    </div>
                                </Link>
                                <div className="bg-gray-50 p-5 rounded-2xl border border-dashed border-gray-200 flex items-center gap-4 opacity-70">
                                    <div className="bg-gray-100 p-3 rounded-xl text-gray-400">
                                        <Code className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-700">Próximamente...</h4>
                                        <p className="text-xs text-gray-500 mt-1">Más rutas en desarrollo</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Right Column (Stats & Links) */}
                    <div className="space-y-8">
                        <section>
                            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-1">Tu Progreso</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                                    <div className="inline-flex justify-center items-center w-10 h-10 rounded-full bg-green-50 text-green-500 mb-3">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <p className="text-3xl font-extrabold text-gray-900">{completedCoursesCount}</p>
                                    <p className="text-xs font-semibold text-gray-500 uppercase mt-1">Cursos Completados</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                                    <div className="inline-flex justify-center items-center w-10 h-10 rounded-full bg-indigo-50 text-indigo-500 mb-3">
                                        <Award className="w-5 h-5" />
                                    </div>
                                    <p className="text-3xl font-extrabold text-gray-900">{gamification.points}</p>
                                    <p className="text-xs font-semibold text-gray-500 uppercase mt-1">Puntos XP</p>
                                </div>
                            </div>
                        </section>
                        
                        <section>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 px-1">Avisos y Logros</h3>
                            <div className="space-y-3">
                                <div className="flex items-center p-4 bg-white rounded-xl border border-orange-100 shadow-sm relative overflow-hidden group hover:border-orange-200 transition-colors">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-400"></div>
                                    <div className="h-2 w-2 bg-orange-400 rounded-full mr-4 animate-pulse"></div>
                                    <div className="flex-1 font-medium text-sm text-gray-800">Bienvenido a BEX Academy. ¡Comienza tu primera ruta!</div>
                                    <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded ml-2">NUEVO</span>
                                </div>
                                {progressPercentage > 0 && (
                                    <div className="flex items-center p-4 bg-white rounded-xl border border-green-100 shadow-sm relative overflow-hidden group hover:border-green-200 transition-colors">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-400"></div>
                                        <CheckCircle2 className="w-5 h-5 text-green-500 mr-3" />
                                        <div className="flex-1 font-medium text-sm text-gray-800">¡Has completado el {progressPercentage}% de tu curso actual!</div>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </BexLayout>
    );
}
