import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import BexAuthLayout from '@/Layouts/BexAuthLayout';
import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Eye, EyeOff, KeyRound } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

export default function ResetPassword({
    token,
    email,
}: {
    token: string;
    email: string;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <BexAuthLayout title="Restablecer contraseña — BEX Academy">
            <div className="mb-8">
                <Link
                    href={route('login')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-bex-primary transition-colors mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al inicio de sesión
                </Link>

                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                    Nueva contraseña
                </h1>
                <p className="text-gray-500 text-base">
                    Ingresa y confirma tu nueva contraseña para recuperar el acceso a tu cuenta.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                {/* Email Field */}
                <div className="space-y-1.5 group">
                    <InputLabel
                        htmlFor="email"
                        value="Correo electrónico corporativo"
                        className="text-gray-600 text-sm font-medium transition-colors group-focus-within:text-bex-primary"
                    />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="block w-full px-4 py-3.5 bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-bex-primary focus:ring-4 focus:ring-bex-primary/10 rounded-xl shadow-sm transition-all duration-200 placeholder:text-gray-400"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2 text-red-500" />
                </div>

                {/* New Password Field */}
                <div className="space-y-1.5 group">
                    <InputLabel
                        htmlFor="password"
                        value="Nueva contraseña"
                        className="text-gray-600 text-sm font-medium transition-colors group-focus-within:text-bex-primary"
                    />
                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            className="block w-full px-4 py-3.5 bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-bex-primary focus:ring-4 focus:ring-bex-primary/10 rounded-xl shadow-sm transition-all duration-200 pr-12 placeholder:text-gray-400"
                            autoComplete="new-password"
                            isFocused={true}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="Mínimo 8 caracteres"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-2 rounded-md hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-bex-primary/50"
                            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    <InputError message={errors.password} className="mt-2 text-red-500" />
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-1.5 group">
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirmar nueva contraseña"
                        className="text-gray-600 text-sm font-medium transition-colors group-focus-within:text-bex-primary"
                    />
                    <div className="relative">
                        <TextInput
                            id="password_confirmation"
                            type={showConfirmation ? 'text' : 'password'}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="block w-full px-4 py-3.5 bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-bex-primary focus:ring-4 focus:ring-bex-primary/10 rounded-xl shadow-sm transition-all duration-200 pr-12 placeholder:text-gray-400"
                            autoComplete="new-password"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            placeholder="Repite tu nueva contraseña"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmation(!showConfirmation)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-2 rounded-md hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-bex-primary/50"
                            aria-label={showConfirmation ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        >
                            {showConfirmation ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>
                    <InputError message={errors.password_confirmation} className="mt-2 text-red-500" />
                </div>

                {/* Submit Button */}
                <div className="pt-1">
                    <PrimaryButton
                        className="w-full flex justify-center items-center gap-2 bg-[#F05A28] hover:bg-[#E04B1A] focus:bg-[#E04B1A] active:bg-[#C23A0B] py-4 rounded-xl text-white shadow-[0_8px_20px_rgba(240,90,40,0.25)] hover:shadow-[0_12px_25px_rgba(240,90,40,0.35)] text-base font-semibold transition-all duration-250 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                        disabled={processing}
                    >
                        {processing ? (
                            <span className="flex items-center gap-2">
                                <svg
                                    className="animate-spin h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    />
                                </svg>
                                Guardando...
                            </span>
                        ) : (
                            <>
                                RESTABLECER CONTRASEÑA <KeyRound className="w-4 h-4 ml-1" />
                            </>
                        )}
                    </PrimaryButton>
                </div>
            </form>
        </BexAuthLayout>
    );
}
