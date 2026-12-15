import { useState } from 'react';
import BexLayout from '@/Layouts/BexLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/Components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/Components/ui/dialog';
import { Key, Trash2, Copy, Check, Terminal, Globe, Code2 } from 'lucide-react';

export default function ApiIndex({ auth, apiKeys, flash }: PageProps<{ apiKeys: any[], flash: any }>) {
    const [showingNewKeyDialog, setShowingNewKeyDialog] = useState(false);
    const [keyToDelete, setKeyToDelete] = useState<number | null>(null);
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
    });

    const createKey = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.api-keys.store'), {
            onSuccess: () => {
                setShowingNewKeyDialog(false);
                reset();
            }
        });
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedKey(text);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    return (
        <BexLayout user={auth.user} header={
            <div className="flex items-center justify-between w-full">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Integraciones API
                </h2>
                <Button onClick={() => setShowingNewKeyDialog(true)} className="bg-bex-primary hover:bg-blue-800">
                    <Key className="mr-2 h-4 w-4" /> Generar API Key
                </Button>
            </div>
        }>
            <Head title="API e Integraciones" />

            <div className="max-w-7xl mx-auto py-6 space-y-6">
                
                {/* Alert for newly generated key */}
                {flash?.new_api_key && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-md shadow-sm">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <Key className="h-5 w-5 text-green-500" />
                            </div>
                            <div className="ml-3 w-full">
                                <h3 className="text-sm font-medium text-green-800">API Key Generada Exitosamente</h3>
                                <div className="mt-2 text-sm text-green-700">
                                    <p>Esta es la única vez que verás la clave completa. Por favor cópiala y guárdala en un lugar seguro.</p>
                                    <div className="mt-3 flex items-center gap-2">
                                        <code className="px-3 py-2 bg-white rounded border border-green-200 text-gray-800 font-mono text-sm w-full break-all">
                                            {flash.new_api_key}
                                        </code>
                                        <Button size="sm" variant="outline" className="bg-white whitespace-nowrap" onClick={() => copyToClipboard(flash.new_api_key)}>
                                            {copiedKey === flash.new_api_key ? <><Check className="h-4 w-4 mr-1" /> Copiado</> : <><Copy className="h-4 w-4 mr-1" /> Copiar</>}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Left Column: Key Management */}
                    <div className="lg:col-span-1 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center text-gray-800">
                                    <Key className="h-5 w-5 mr-2 text-bex-primary" />
                                    Tus API Keys Activas
                                </CardTitle>
                                <CardDescription>
                                    Gestiona las claves de acceso para ERPs y aplicaciones de terceros.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {apiKeys.length === 0 ? (
                                    <div className="text-center py-6 text-gray-500">
                                        <p className="text-sm">No hay ninguna API Key generada aún.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {apiKeys.map((apiKey) => (
                                            <div key={apiKey.id} className="p-3 border rounded-lg bg-gray-50 flex justify-between items-center group">
                                                <div>
                                                    <p className="font-medium text-sm text-gray-900">{apiKey.name}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-xs text-gray-500 font-mono bg-gray-200 px-1.5 py-0.5 rounded">
                                                            {apiKey.key.substring(0, 8)}••••••••{apiKey.key.substring(apiKey.key.length - 4)}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        Último uso: {apiKey.last_used_at ? new Date(apiKey.last_used_at).toLocaleDateString() : 'Nunca'}
                                                    </p>
                                                </div>
                                                <button 
                                                    onClick={() => setKeyToDelete(apiKey.id)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors opacity-0 group-hover:opacity-100"
                                                    title="Revocar acceso"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column: Documentation */}
                    <div className="lg:col-span-2">
                        <Card className="h-full border-gray-200 shadow-sm">
                            <CardHeader className="border-b bg-gray-50/50 pb-4">
                                <CardTitle className="flex items-center text-bex-primary text-xl">
                                    <Code2 className="h-6 w-6 mr-2" />
                                    Documentación de Integración
                                </CardTitle>
                                <CardDescription className="text-sm mt-1">
                                    Guía paso a paso para conectar un ERP o software externo a WikiBEX.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-8">
                                
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-3">
                                        <span className="bg-bex-primary text-white w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2 shadow-sm">1</span>
                                        Autenticación
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-3 ml-8">
                                        Todas las peticiones a la API deben incluir tu <b>API Key</b> en los encabezados HTTP usando el formato <code className="bg-gray-100 px-1 py-0.5 rounded text-bex-primary">Bearer Token</code>.
                                    </p>
                                    <div className="ml-8 bg-zinc-900 rounded-lg p-4 shadow-inner">
                                        <code className="text-sm text-green-400 font-mono">Authorization: Bearer TU_API_KEY_AQUI</code>
                                    </div>
                                </div>

                                <div className="border-t pt-6">
                                    <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-3">
                                        <span className="bg-bex-primary text-white w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2 shadow-sm">2</span>
                                        Listar Publicaciones (Endpoint)
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4 ml-8">
                                        Devuelve una lista paginada de todos los manuales y artículos marcados como <b>Públicos</b> y <b>Publicados</b>. Ideal para mostrar un índice o buscador en tu aplicación.
                                    </p>
                                    <div className="ml-8 bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4 inline-flex items-center shadow-sm">
                                        <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-md mr-3 tracking-wide">GET</span>
                                        <code className="text-sm text-gray-800 font-mono">/api/v1/wikibex/publications</code>
                                    </div>
                                    <div className="ml-8 bg-[#1e1e1e] rounded-lg p-4 relative group shadow-inner">
                                        <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => copyToClipboard('curl -X GET "'+window.location.origin+'/api/v1/wikibex/publications" -H "Authorization: Bearer TU_API_KEY_AQUI" -H "Accept: application/json"')} className="text-gray-400 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-md transition-colors">
                                                <Copy className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <pre className="text-sm text-gray-300 overflow-x-auto font-mono leading-relaxed">
<span className="text-pink-400">curl</span> -X GET <span className="text-yellow-300">"{window.location.origin}/api/v1/wikibex/publications"</span> \
     -H <span className="text-yellow-300">"Authorization: Bearer TU_API_KEY_AQUI"</span> \
     -H <span className="text-yellow-300">"Accept: application/json"</span>
                                        </pre>
                                    </div>
                                </div>

                                <div className="border-t pt-6">
                                    <h3 className="text-lg font-semibold text-gray-800 flex items-center mb-3">
                                        <span className="bg-bex-primary text-white w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2 shadow-sm">3</span>
                                        Obtener el Contenido Completo
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4 ml-8">
                                        Devuelve los bloques de contenido (HTML/Texto) de una publicación específica. Puedes buscarla por su ID numérico o por su Código de Referencia.
                                    </p>
                                    <div className="ml-8 bg-gray-50 border border-gray-200 rounded-lg p-3 mb-4 inline-flex items-center shadow-sm">
                                        <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-md mr-3 tracking-wide">GET</span>
                                        <code className="text-sm text-gray-800 font-mono">/api/v1/wikibex/publications/&#123;code_or_id&#125;</code>
                                    </div>
                                    
                                    <div className="ml-8 mt-6">
                                        <h4 className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2">Ejemplo de Respuesta (JSON)</h4>
                                        <div className="bg-[#1e1e1e] rounded-lg p-4 relative shadow-inner">
                                            <pre className="text-sm text-[#9cdcfe] overflow-x-auto font-mono leading-relaxed">
&#123;
  <span className="text-[#ce9178]">"id"</span>: <span className="text-[#b5cea8]">1</span>,
  <span className="text-[#ce9178]">"title"</span>: <span className="text-[#ce9178]">"Manual de Integración"</span>,
  <span className="text-[#ce9178]">"code"</span>: <span className="text-[#ce9178]">"MAN-001"</span>,
  <span className="text-[#ce9178]">"blocks"</span>: [
    &#123;
      <span className="text-[#ce9178]">"type"</span>: <span className="text-[#ce9178]">"heading"</span>,
      <span className="text-[#ce9178]">"content"</span>: <span className="text-[#ce9178]">"Introducción"</span>,
      <span className="text-[#ce9178]">"order"</span>: <span className="text-[#b5cea8]">1</span>
    &#125;,
    &#123;
      <span className="text-[#ce9178]">"type"</span>: <span className="text-[#ce9178]">"rich_text"</span>,
      <span className="text-[#ce9178]">"content"</span>: <span className="text-[#ce9178]">"&lt;p&gt;Este es el contenido formateado del artículo.&lt;/p&gt;"</span>,
      <span className="text-[#ce9178]">"order"</span>: <span className="text-[#b5cea8]">2</span>
    &#125;
  ]
&#125;
                                            </pre>
                                        </div>
                                    </div>
                                </div>

                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Dialog for New API Key */}
            <Dialog open={showingNewKeyDialog} onOpenChange={setShowingNewKeyDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Generar Nueva API Key</DialogTitle>
                        <DialogDescription>
                            Crea una clave de acceso para un nuevo ERP o sistema externo.
                        </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={createKey} className="space-y-4 pt-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Nombre del Sistema / Aliado</label>
                            <input 
                                type="text" 
                                className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-bex-primary focus:ring-bex-primary" 
                                placeholder="Ej. ERP SAP - Cliente X"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                required
                            />
                            {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setShowingNewKeyDialog(false)}>Cancelar</Button>
                            <Button type="submit" className="bg-bex-primary hover:bg-blue-800" disabled={processing}>Generar Clave</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Dialog for Delete API Key */}
            <Dialog open={keyToDelete !== null} onOpenChange={(open) => !open && setKeyToDelete(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="text-red-600 flex items-center">
                            <Trash2 className="h-5 w-5 mr-2" /> Revocar API Key
                        </DialogTitle>
                        <DialogDescription>
                            ¿Estás seguro de que deseas eliminar esta clave? Cualquier sistema que la esté utilizando perderá acceso a la API de WikiBEX inmediatamente.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-4">
                        <Button variant="outline" onClick={() => setKeyToDelete(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={() => {
                            if (keyToDelete !== null) {
                                router.delete(route('admin.api-keys.destroy', keyToDelete), {
                                    onSuccess: () => setKeyToDelete(null)
                                });
                            }
                        }}>
                            Sí, Revocar Acceso
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </BexLayout>
    );
}
