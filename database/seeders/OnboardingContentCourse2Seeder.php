<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\ContentBlock;
use App\Models\User;
use Illuminate\Support\Str;

class OnboardingContentCourse2Seeder extends Seeder
{
    public function run(): void
    {
        $admin = User::first();
        $adminId = $admin ? $admin->id : 1;

        $course = Course::where('slug', 'curso-2-bex-movil')->first();
        if (!$course) return;

        $modules = Module::where('course_id', $course->id)->orderBy('order')->get();
        if ($modules->count() < 3) return;

        $modFundamentos = $modules[0];
        $modCore = $modules[1];
        $modArquitectura = $modules[2];

        // Módulo 1: Fundamentos
        $this->createLessons($modFundamentos, $adminId, [
            [
                'title' => '2.1 ¿Qué es BEX Móvil?',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'BEX Móvil: La herramienta en campo'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>BEX Móvil es una aplicación para dispositivos Android diseñada para que los preventistas, vendedores y repartidores tengan acceso inmediato y offline a la información del ERP de su empresa.</p>'])],
                ]
            ],
            [
                'title' => '2.2 ¿Para quién está diseñado?',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Diseñado principalmente para fuerzas de ventas B2B (Business to Business), distribución TAT (Tienda a Tienda) y preventistas que visitan clientes en rutas preestablecidas.</p>'])],
                ]
            ],
            [
                'title' => '2.3 Aplicación móvil',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>La interfaz que usa el vendedor. Le permite tomar pedidos, aplicar descuentos autorizados, revisar inventario y enviar la información hacia la central.</p>'])],
                ]
            ],
            [
                'title' => '2.4 Web administrativa',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>El portal web donde el equipo de soporte y administración del cliente puede monitorear las ventas, auditar sincronizaciones y extraer reportes gerenciales.</p>'])],
                ]
            ]
        ], 0);

        // Módulo 2: Funcionalidades Core
        $this->createLessons($modCore, $adminId, [
            [
                'title' => '2.5 Gestión de rutas',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Control de Ruteros'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>BEX permite organizar qué clientes debe visitar un vendedor cada día de la semana. Un error común de sincronización de clientes es que no están asignados en el rutero del día correcto.</p>'])],
                ]
            ],
            [
                'title' => '2.6 Encuestas',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Formularios dinámicos que se pueden asignar a los vendedores para recopilar información de mercado o estado de exhibiciones (trade marketing).</p>'])],
                ]
            ],
            [
                'title' => '2.7 Pedidos',
                'blocks' => [
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'El Corazón de BEX', 'description' => 'La funcionalidad principal. Capturar la venta en campo garantizando que cumpla con reglas de precio, cartera e inventario.'])],
                ]
            ],
            [
                'title' => '2.8 Clientes',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Visualización de la base de datos de clientes, historial de compras, saldos pendientes y datos de contacto.</p>'])],
                ]
            ],
            [
                'title' => '2.9 Productos',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Catálogo digital con imágenes, descripciones técnicas, unidades de empaque y atributos.</p>'])],
                ]
            ],
            [
                'title' => '2.10 Inventario',
                'blocks' => [
                    ['type' => 'WARNING', 'content' => json_encode(['text' => 'El inventario en BEX depende de la bodega asignada al vendedor. Si ve inventario cero, validar primero la bodega.'])],
                ]
            ],
            [
                'title' => '2.11 Precios',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Motor de cálculo que respeta las listas de precios, descuentos escalonados y promociones configuradas en el ERP.</p>'])],
                ]
            ],
            [
                'title' => '2.12 Cartera',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Módulo de recaudo que permite asentar pagos y generar recibos de caja en la ruta.</p>'])],
                ]
            ]
        ], 4);

        // Módulo 3: Arquitectura
        $this->createLessons($modArquitectura, $adminId, [
            [
                'title' => '2.13 Cómo funciona el ecosistema',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'El viaje de los datos'])],
                    ['type' => 'DIAGRAM', 'content' => json_encode(['mermaid' => 'graph TD; ERP-->Integraciones; Integraciones-->Datos_Planos_Tablas; Datos_Planos_Tablas-->Base_BEX; Base_BEX-->BEX_Movil; BEX_Movil-->Usuario;'])],
                    ['type' => 'ACTIVITY', 'content' => json_encode(['prompt' => 'Si un precio está mal en la aplicación (Usuario), ¿dónde crees que pudo originarse el problema basándote en el diagrama superior? (Pista: Rastrea hacia atrás)'])],
                ]
            ]
        ], 12);
    }

    private function createLessons($module, $adminId, $lessonsData, $startOrder)
    {
        foreach ($lessonsData as $index => $lessonData) {
            $lesson = Lesson::create([
                'module_id' => $module->id,
                'title' => $lessonData['title'],
                'slug' => Str::slug($lessonData['title']),
                'order' => $startOrder + $index + 1,
                'status' => 'published',
                'created_by' => $adminId,
            ]);

            foreach ($lessonData['blocks'] as $blockIndex => $blockData) {
                ContentBlock::create([
                    'blockable_id' => $lesson->id,
                    'blockable_type' => Lesson::class,
                    'type' => $blockData['type'],
                    'content' => $blockData['content'],
                    'order' => $blockIndex + 1,
                ]);
            }
        }
    }
}
