import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { RefreshCw, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

interface CaptchaFieldProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    refreshKey?: number;
}

export default function CaptchaField({
    value,
    onChange,
    error,
    refreshKey = 0,
}: CaptchaFieldProps) {
    const [timestamp, setTimestamp] = useState<number>(() => Date.now());
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        if (refreshKey > 0) {
            setTimestamp(Date.now());
        }
    }, [refreshKey]);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimestamp(Date.now());
        onChange('');
        window.setTimeout(() => setIsRefreshing(false), 350);
    };

    const captchaUrl = `${route('captcha.image')}?t=${timestamp}`;

    return (
        <div className="space-y-1.5 group">
            <InputLabel
                htmlFor="captcha"
                className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors group-focus-within:text-bex-primary"
            >
                <ShieldCheck className="h-4 w-4 text-bex-primary" />
                <span>Verificación de seguridad</span>
            </InputLabel>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
                {/* CAPTCHA Image + Refresh */}
                <div className="flex items-center gap-2">
                    <div className="flex h-[54px] w-[180px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 shadow-sm select-none">
                        <img
                            src={captchaUrl}
                            alt="Código de verificación CAPTCHA"
                            className="h-full w-full object-contain"
                            draggable={false}
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleRefresh}
                        title="Generar nuevo código"
                        aria-label="Generar nuevo código"
                        className="flex h-[54px] w-[46px] shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-500 shadow-sm transition-all duration-200 hover:border-bex-primary/40 hover:bg-white hover:text-bex-primary focus:outline-none focus:ring-2 focus:ring-bex-primary/30"
                    >
                        <RefreshCw
                            className={`h-4 w-4 transition-transform duration-300 ${
                                isRefreshing ? 'rotate-180' : ''
                            }`}
                        />
                    </button>
                </div>

                {/* CAPTCHA Code Input */}
                <div className="flex-1">
                    <TextInput
                        id="captcha"
                        type="text"
                        name="captcha"
                        value={value}
                        maxLength={5}
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="Escribe el código"
                        onChange={(e) => onChange(e.target.value.toUpperCase())}
                        className="block h-[54px] w-full rounded-xl border-gray-200 bg-gray-50 px-4 text-center font-mono text-base font-semibold tracking-[0.25em] text-gray-900 uppercase shadow-sm transition-all duration-200 placeholder:font-sans placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-gray-400 focus:border-bex-primary focus:bg-white focus:ring-4 focus:ring-bex-primary/10"
                    />
                </div>
            </div>

            <InputError message={error} className="mt-1.5 text-red-500" />
        </div>
    );
}
