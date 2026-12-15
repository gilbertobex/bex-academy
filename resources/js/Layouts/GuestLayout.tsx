import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#151515] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-[#151515] to-black">
            {/* Elementos decorativos de fondo */}
            <div className="absolute top-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-bex-primary/10 blur-[120px]"></div>
                <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] rounded-full bg-orange-600/10 blur-[100px]"></div>
            </div>

            <div className="z-10 w-full flex flex-col items-center sm:max-w-md px-6">
                <Link href="/" className="mb-10 flex flex-col items-center group relative">
                    {/* Glow debajo del logo */}
                    <div className="absolute inset-0 bg-bex-primary/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    {/* Contenedor del Logo de BEX Academy */}
                    <div className="relative z-10 flex flex-col items-center">
                        {/* Intenta cargar la imagen del logo. Si el usuario no la ha subido a public/images/logo.png, muestra el tipográfico. */}
                        <img 
                            src="/images/logo.png" 
                            alt="BEX Academy Logo" 
                            className="h-24 w-auto object-contain drop-shadow-2xl"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                document.getElementById('fallback-logo')?.classList.remove('hidden');
                            }}
                        />
                        
                        {/* Logo tipográfico Fallback (oculto por defecto si existe la imagen) */}
                        <div id="fallback-logo" className="hidden flex-col items-center">
                            <div className="flex items-center gap-1.5 mb-1">
                                <svg className="w-10 h-10 text-bex-primary drop-shadow-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
                                    <path d="M5 3v4M19 17v4M3 5h4M17 19h4"/>
                                </svg>
                                <span className="text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">BEX</span>
                            </div>
                            <span className="text-[0.95rem] font-medium uppercase tracking-[0.3em] text-gray-400 group-hover:text-gray-300 transition-colors">Academy</span>
                        </div>
                    </div>
                </Link>

                <div className="w-full overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/10 px-8 py-10 shadow-2xl sm:rounded-2xl relative z-10">
                    {/* Efecto Glow en el borde superior de la tarjeta */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-bex-primary to-transparent opacity-80"></div>
                    {children}
                </div>
                
                <div className="mt-8 text-center text-sm text-gray-500 z-10">
                    &copy; {new Date().getFullYear()} BEX Soluciones. Todos los derechos reservados.
                </div>
            </div>
        </div>
    );
}
