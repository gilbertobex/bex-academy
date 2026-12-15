import { SVGAttributes } from 'react';

export default function ApplicationLogo(props: SVGAttributes<SVGElement>) {
    return (
        <div className="flex items-center gap-2">
            <svg 
                {...props} 
                viewBox="0 0 100 100" 
                className={`text-bex-primary fill-current ${props.className || ''}`}
                preserveAspectRatio="xMidYMid meet"
                style={{ width: 'auto', height: '100%' }}
            >
                <path d="M50 10 L85 25 L50 40 L15 25 Z" className="text-gray-200 fill-current" />
                <path d="M25 30 L25 50 C25 65, 75 65, 75 50 L75 30" stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-200" />
                <circle cx="20" cy="55" r="5" className="text-gray-300 fill-current" />
                <path d="M40 85 C25 85, 15 70, 15 55 C15 40, 25 30, 40 30 C55 30, 65 40, 65 55 C65 70, 55 85, 40 85 Z" fill="none" stroke="currentColor" strokeWidth="10" />
                <path d="M60 40 L80 20 M65 50 L85 30 M65 60 L80 45" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col justify-center">
                <span className="text-2xl font-extrabold tracking-tight text-gray-800 dark:text-white leading-none">
                    BEX
                </span>
                <span className="text-[0.45rem] font-bold uppercase tracking-[0.25em] text-gray-500 leading-none mt-0.5">
                    Academy
                </span>
            </div>
        </div>
    );
}
