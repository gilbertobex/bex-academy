import { useState, useEffect, useRef } from 'react';
import { Search, Loader2, Book, FileText, ChevronRight } from 'lucide-react';
import { Link } from '@inertiajs/react';

interface SearchResult {
    id: number;
    title: string;
    slug: string;
    space_name: string;
    category_name: string;
    snippet: string;
    url: string;
}

export default function WikiSearch() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [dropdownRef]);

    // Debounced Search
    useEffect(() => {
        if (query.trim().length < 2) {
            setResults([]);
            setIsOpen(false);
            return;
        }

        const delayDebounceFn = setTimeout(async () => {
            setIsLoading(true);
            try {
                const response = await fetch(`/wiki/search?q=${encodeURIComponent(query)}`, {
                    headers: { 'Accept': 'application/json' }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    setResults(data);
                    setIsOpen(true);
                }
            } catch (error) {
                console.error("Search failed:", error);
            } finally {
                setIsLoading(false);
            }
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    return (
        <div className="relative w-full max-w-2xl mx-auto" ref={dropdownRef}>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    {isLoading ? (
                        <Loader2 className="h-5 w-5 text-bex-primary animate-spin" />
                    ) : (
                        <Search className="h-5 w-5 text-gray-400 group-focus-within:text-bex-primary transition-colors" />
                    )}
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => { if (results.length > 0) setIsOpen(true); }}
                    className="block w-full pl-11 pr-4 py-4 border-2 border-gray-100 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:bg-white focus:border-bex-primary focus:ring-4 focus:ring-bex-primary/10 transition-all shadow-sm text-gray-900 font-medium text-lg"
                    placeholder="Busca artículos, guías, manuales y más..."
                    autoComplete="off"
                />
            </div>

            {/* Results Dropdown */}
            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    {results.length > 0 ? (
                        <ul className="max-h-[60vh] overflow-y-auto divide-y divide-gray-50">
                            {results.map((result) => (
                                <li key={result.id}>
                                    <Link 
                                        href={result.url} 
                                        className="block p-4 hover:bg-blue-50/50 transition-colors group"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:border-blue-200 group-hover:text-bex-primary transition-colors text-gray-400">
                                                <FileText className="h-5 w-5" />
                                            </div>
                                            <div className="flex-grow min-w-0">
                                                <h4 className="text-base font-bold text-gray-900 group-hover:text-bex-primary transition-colors line-clamp-1">
                                                    {result.title}
                                                </h4>
                                                <div className="flex items-center gap-2 mt-1 text-xs font-medium text-gray-500">
                                                    <span className="flex items-center gap-1 text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
                                                        <Book className="h-3 w-3" /> {result.space_name}
                                                    </span>
                                                    <ChevronRight className="h-3 w-3 text-gray-300" />
                                                    <span className="text-gray-500">{result.category_name}</span>
                                                </div>
                                                <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                                                    {result.snippet}...
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="p-8 text-center">
                            <Search className="h-8 w-8 text-gray-200 mx-auto mb-3" />
                            <p className="text-gray-500 font-medium">No encontramos resultados para "{query}"</p>
                            <p className="text-sm text-gray-400 mt-1">Intenta con otros términos o palabras clave.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
