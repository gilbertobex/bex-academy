<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\ContentBlock;
use App\Models\User;
use Illuminate\Support\Str;

class OnboardingContentCourse3Seeder extends Seeder
{
    public function run(): void
    {
        $admin = User::first();
        $adminId = $admin ? $admin->id : 1;

        $course = Course::where('slug', 'curso-3-ecosistema-bex-e-integraciones')->first();
        if (!$course) return;

        $module = Module::where('course_id', $course->id)->orderBy('order')->first();
        if (!$module) return;

        $lessonsData = [
            [
                'title' => '3.1 ERP',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'El Sistema Central'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>El ERP (Enterprise Resource Planning) es el sistema central del cliente (ej. SAP, SIIGO, UNOEE). Es el origen de casi toda la información que viaja a BEX.</p>'])],
                ]
            ],
            [
                'title' => '3.2 Información proveniente del ERP',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>BEX necesita extraer datos como clientes, productos, listas de precios, inventario y cartera para que el vendedor pueda operar en la calle.</p>'])],
                ]
            ],
            [
                'title' => '3.3 Planos',
                'blocks' => [
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'Archivos Planos (.txt, .csv)', 'description' => 'Método de integración donde el ERP exporta la información a un archivo de texto con columnas separadas por comas, pipes o tabulaciones. Este archivo es leído por BEX.'])],
                ]
            ],
            [
                'title' => '3.4 Tablas temporales',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Otro método de integración. El ERP inserta la información en tablas intermedias dentro de una base de datos (SQL Server, MySQL, Oracle) y BEX lee de allí.</p>'])],
                ]
            ],
            [
                'title' => '3.5 Extracciones',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>El proceso automatizado que ocurre en el servidor del cliente para "sacar" los datos del ERP hacia Planos o Tablas Temporales.</p>'])],
                ]
            ],
            [
                'title' => '3.6 Importaciones',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'BEX leyendo los datos'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Es el proceso interno de BEX que "lee" los planos o tablas temporales y los procesa para insertarlos en la base de datos oficial de BEX Móvil.</p>'])],
                ]
            ],
            [
                'title' => '3.7 Integraciones',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>El área o sistema responsable de que el puente entre el ERP y BEX funcione sin errores.</p>'])],
                ]
            ],
            [
                'title' => '3.8 Base de datos BEX',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Nuestra base de datos en la nube (MySQL o PostgreSQL). Las tablas de BEX suelen tener el prefijo s1e (ej. s1eclientes, s1eproductos).</p>'])],
                ]
            ],
            [
                'title' => '3.9 Sincronización',
                'blocks' => [
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'Sincronizar', 'description' => 'La acción que hace el vendedor en su dispositivo Android (BEX Móvil) para conectarse a la Base de datos BEX (nube) y descargar la información más reciente.'])],
                ]
            ],
            [
                'title' => '3.10 Flujo completo de información',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Concepto Fundamental: El Flujo'])],
                    ['type' => 'DIAGRAM', 'content' => json_encode(['mermaid' => 'graph LR; Cliente[Cliente] --> ERP; ERP --> PlanosTablas[Planos/Tablas]; PlanosTablas --> Procesos[Procesos/Importaciones]; Procesos --> BEX[Base BEX]; BEX --> Aplicacion[BEX Móvil];'])],
                    ['type' => 'ACTIVITY', 'content' => json_encode(['prompt' => 'Ejercicio de diagnóstico: Un cliente fue creado en el ERP, pero NO aparece en los Planos. ¿Es un problema de BEX Móvil o de la Extracción del ERP?'])],
                    ['type' => 'ACTIVITY', 'content' => json_encode(['prompt' => 'Ejercicio de diagnóstico: Un cliente aparece en los Planos correctamente, pero no está en la base de datos BEX. ¿Qué proceso pudo fallar?'])],
                ]
            ]
        ];

        foreach ($lessonsData as $index => $lessonData) {
            $lesson = Lesson::create([
                'module_id' => $module->id,
                'title' => $lessonData['title'],
                'slug' => Str::slug($lessonData['title']),
                'order' => $index + 1,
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
