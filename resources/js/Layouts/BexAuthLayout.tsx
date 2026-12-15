import { Head, Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

interface BexAuthLayoutProps extends PropsWithChildren {
    title: string;
}

export default function BexAuthLayout({ title, children }: BexAuthLayoutProps) {
    return (
        <div className="min-h-screen flex bg-white font-sans text-gray-900 selection:bg-bex-primary selection:text-white">
            <Head title={title} />

            {/* Left Panel: Functional Auth Area */}
            <div className="w-full lg:w-[45%] flex flex-col justify-between p-8 sm:p-12 lg:px-16 xl:px-24 bg-white relative z-10">
                {/* Header / Brand Text */}
                <div className="flex items-center">
                    <Link
                        href={route('login')}
                        className="text-xl font-bold tracking-tight text-gray-800 hover:opacity-90 transition-opacity"
                    >
                        BEX<span className="text-bex-primary">Academy</span>
                    </Link>
                </div>

                {/* Form Container */}
                <div className="w-full max-w-md mx-auto my-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                    {children}
                </div>

                {/* Footer */}
                <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} BexSoluciones. Todos los derechos reservados.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-gray-900 transition-colors">
                            Privacidad
                        </a>
                        <a href="#" className="hover:text-gray-900 transition-colors">
                            Términos
                        </a>
                    </div>
                </div>
            </div>

            {/* Right Panel: Immersive Brand Experience (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-[#F05A28] items-center justify-center">
                <div
                    className="absolute inset-0 w-full h-full bg-center bg-no-repeat opacity-90 transition-transform duration-1000 hover:scale-105"
                    style={{
                        backgroundImage: "url('/images/bex-graphic-bg.png')",
                        backgroundSize: '85%',
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F05A28] via-transparent to-[#F05A28] pointer-events-none opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#F05A28] via-transparent to-[#F05A28] pointer-events-none opacity-40" />
                <div className="absolute inset-0 bg-[#F05A28]/10 mix-blend-multiply pointer-events-none" />

                <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs px-4 py-2 rounded-full font-medium tracking-wide z-10 shadow-lg">
                    Plataforma Corporativa v2.0
                </div>
            </div>
        </div>
    );
}
