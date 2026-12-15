import CaptchaField from '@/Components/CaptchaField';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import BexAuthLayout from '@/Layouts/BexAuthLayout';
import { Link, useForm } from '@inertiajs/react';
import { ArrowRight, Eye, EyeOff, HelpCircle } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        captcha: '',
        remember: false as boolean,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [captchaRefreshKey, setCaptchaRefreshKey] = useState(0);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password', 'captcha'),
            onError: () => setCaptchaRefreshKey((prev) => prev + 1),
        });
    };

    return (
        <BexAuthLayout title="Ingresar a BEX Academy">
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                    Bienvenido a BEX Academy
                </h1>
                <p className="text-gray-500 text-base sm:text-lg">
                    Desarrolla tus habilidades. Impulsa tu crecimiento.
                </p>
            </div>

            {status && (
                <div className="mb-6 text-sm font-medium text-green-700 bg-green-50 p-4 rounded-xl border border-green-200 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0"></div>
                    <span>{status}</span>
                </div>
            )}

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
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="tu@empresa.com"
                    />
                    <InputError message={errors.email} className="mt-2 text-red-500" />
                </div>

                {/* Password Field */}
                <div className="space-y-1.5 group">
                    <div className="flex justify-between items-center">
                        <InputLabel
                            htmlFor="password"
                            value="Contraseña"
                            className="text-gray-600 text-sm font-medium transition-colors group-focus-within:text-bex-primary"
                        />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-sm text-bex-primary hover:text-bex-primary/80 font-medium transition-colors"
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        )}
                    </div>
                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            className="block w-full px-4 py-3.5 bg-gray-50 border-gray-200 text-gray-900 focus:bg-white focus:border-bex-primary focus:ring-4 focus:ring-bex-primary/10 rounded-xl shadow-sm transition-all duration-200 pr-12 placeholder:text-gray-400"
                            autoComplete="current-password"
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••••••"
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

                {/* CAPTCHA Field */}
                <CaptchaField
                    value={data.captcha}
                    onChange={(value) => setData('captcha', value)}
                    error={errors.captcha}
                    refreshKey={captchaRefreshKey}
                />

                {/* Remember Me */}
                <div className="flex items-center">
                    <label className="flex items-center group cursor-pointer">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded border-gray-300 text-bex-primary shadow-sm focus:ring-bex-primary/30 transition-colors cursor-pointer"
                        />
                        <span className="ml-2.5 text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                            Mantener sesión iniciada
                        </span>
                    </label>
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
                                Iniciando...
                            </span>
                        ) : (
                            <>
                                INGRESAR <ArrowRight className="w-5 h-5 ml-1" />
                            </>
                        )}
                    </PrimaryButton>
                </div>
            </form>

            {/* Support Help */}
            <div className="mt-8 text-center">
                <Link
                    href={route('password.request')}
                    className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors"
                >
                    <HelpCircle className="w-4 h-4" />
                    ¿Problemas para ingresar? Recupera tu acceso
                </Link>
            </div>
        </BexAuthLayout>
    );
}
