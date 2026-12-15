<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\ContentBlock;
use App\Models\User;
use Illuminate\Support\Str;

class OnboardingContentCourse4Seeder extends Seeder
{
    public function run(): void
    {
        $admin = User::first();
        $adminId = $admin ? $admin->id : 1;

        $course = Course::where('slug', 'curso-4-datos-maestros')->first();
        if (!$course) return;

        $module = Module::where('course_id', $course->id)->orderBy('order')->first();
        if (!$module) return;

        $lessonsData = [
            [
                'title' => '4.1 Clientes',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'El Dato Maestro: Clientes'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Los clientes son la base de la operación. En BEX, un cliente debe tener asociado obligatoriamente: un vendedor, una lista de precios, una condición de pago y un estado activo.</p>'])],
                ]
            ],
            [
                'title' => '4.2 Vendedores',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>El vendedor o asesor es el eje de la aplicación. Toda la información que se descarga al dispositivo se filtra por el código del vendedor. Un vendedor solo ve a sus clientes y su bodega.</p>'])],
                ]
            ],
            [
                'title' => '4.3 Cartera',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Documentos contables con saldos pendientes. BEX extrae las facturas no pagadas para que el vendedor pueda gestionar el recaudo.</p>'])],
                ]
            ],
            [
                'title' => '4.4 Precios',
                'blocks' => [
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'Listas de Precios', 'description' => 'A diferencia de tener un precio único, BEX maneja múltiples listas. El precio que ve un cliente depende de la lista que tenga asignada. Si un precio parece incorrecto, SIEMPRE se debe validar primero qué lista tiene asignada el cliente.'])],
                ]
            ],
            [
                'title' => '4.5 Inventario',
                'blocks' => [
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Las existencias físicas. El inventario siempre está atado a una Bodega. El vendedor solo puede comprometer inventario de la bodega que tiene asignada.</p>'])],
                ]
            ],
            [
                'title' => '4.6 Productos',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Catálogo de Productos'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Contiene la información base: Código, Nombre, Línea, Grupo, Unidad de Empaque, Impuestos (IVA, ICO).</p>'])],
                    ['type' => 'ACTIVITY', 'content' => json_encode(['prompt' => 'Si un cliente llama diciendo "El producto Coca-Cola 3L aparece con precio de $0", ¿Identifica qué dato maestro debes revisar? (Opciones: Inventario, Precios, Vendedores)'])],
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
