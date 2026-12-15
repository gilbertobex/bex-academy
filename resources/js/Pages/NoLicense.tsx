// @ts-nocheck
import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import BexLayout from '@/Layouts/BexLayout';

export default function NoLicense({ module, message }) {
    const user = usePage().props.auth.user;
    
    const moduleNames = {
        'LMS': 'BEX Academy',
        'WIKI': 'WikiBEX',
        'DIAGNOSTIC': 'Centro de Diagnóstico'
    };

    const moduleName = moduleNames[module.toUpperCase()] || module;

    return (
        <BexLayout user={user}>
            <Head title="Acceso Denegado" />
            <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full text-center space-y-8 bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
                    <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-50 text-red-500 mb-6">
                        <ShieldAlert className="h-12 w-12" />
                    </div>
                    
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Acceso Restringido</h2>
                        <h3 className="text-lg font-medium text-gray-600">Módulo: {moduleName}</h3>
                        <p className="mt-4 text-gray-500 text-sm">
                            {message}
                        </p>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600 text-left border border-gray-200">
                        <p><strong>¿Qué hacer ahora?</strong></p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            <li>Contacta al administrador de BEX de tu empresa.</li>
                            <li>Verifica que la licencia no haya expirado.</li>
                        </ul>
                    </div>
                    
                    <div className="pt-4">
                        <Link
                            href={route('dashboard')}
                            className="inline-flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl px-4 py-3 transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-5 w-5" />
                            Volver al Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        </BexLayout>
    );
}
