import { Award } from 'lucide-react';

export default function Certificate({ course, user, score }: { course: any, user: any, score: number }) {
    return (
        <div className="animate-in zoom-in duration-700 fade-in relative mx-auto w-full max-w-4xl shadow-2xl rounded-sm overflow-hidden border border-gray-200 bg-white aspect-[1.414]">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-50"></div>
            
            {/* Elegant Border */}
            <div className="absolute inset-4 border-[6px] border-double border-yellow-600/30 rounded pointer-events-none"></div>
            <div className="absolute inset-6 border border-yellow-600/20 rounded pointer-events-none"></div>
            
            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 md:p-12 text-center text-gray-900">
                {/* Header Logo */}
                <div className="mb-6 md:mb-8">
                    <div className="font-extrabold text-2xl md:text-3xl tracking-tighter flex items-center justify-center text-bex-primary">
                        BEX <span className="text-gray-900 ml-1 font-light">ACADEMY</span>
                    </div>
                    <p className="text-yellow-700 uppercase tracking-[0.3em] text-[10px] md:text-xs mt-2 font-bold">Certificado de Aprobación</p>
                </div>
                
                {/* Body */}
                <div className="space-y-4 md:space-y-6 flex-1 flex flex-col justify-center w-full">
                    <p className="text-gray-500 font-serif italic text-sm md:text-lg">Por la presente se certifica que</p>
                    
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight capitalize" style={{ fontFamily: 'Georgia, serif' }}>
                        {user.name} {user.last_name}
                    </h2>
                    
                    <div className="w-24 h-0.5 bg-yellow-600/50 mx-auto rounded-full"></div>
                    
                    <p className="text-gray-500 font-serif italic text-sm md:text-lg">Ha completado y aprobado satisfactoriamente el curso de</p>
                    
                    <h3 className="text-xl md:text-2xl font-bold text-bex-primary uppercase tracking-wide">
                        {course?.learning_path?.title || course?.title || 'Curso Finalizado'}
                    </h3>
                </div>
                
                {/* Footer details */}
                <div className="w-full flex justify-between items-end mt-8 md:mt-12 px-4 md:px-12">
                    <div className="text-left w-1/3 border-t border-gray-300 pt-2">
                        <p className="text-gray-500 text-[10px] md:text-xs uppercase tracking-wider mb-1">Puntuación</p>
                        <p className="text-gray-900 font-bold text-lg md:text-xl">{score}%</p>
                    </div>
                    
                    <div className="flex flex-col items-center w-1/3">
                        <Award className="h-12 w-12 md:h-20 md:w-20 text-yellow-500 mb-2 drop-shadow-md" />
                        <p className="text-gray-400 text-[10px] md:text-xs font-mono">ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                    </div>
                    
                    <div className="text-right w-1/3 border-t border-gray-300 pt-2">
                        <p className="text-gray-500 text-[10px] md:text-xs uppercase tracking-wider mb-1">Fecha</p>
                        <p className="text-gray-900 font-bold text-base md:text-lg">{new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
