<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\ContentBlock;
use App\Models\User;
use Illuminate\Support\Str;

class OnboardingContentCourse1Seeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admin = User::first();
        $adminId = $admin ? $admin->id : 1;

        // Buscar Curso 1
        $course = Course::where('slug', 'curso-1-bienvenido-a-bex')->first();
        if (!$course) return;

        // Buscar Módulo 1 del Curso 1
        $module = Module::where('course_id', $course->id)->orderBy('order')->first();
        if (!$module) return;

        $lessonsData = [
            [
                'title' => '1.1 Bienvenido a BEX',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Bienvenido a la familia BEX'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Nos emociona tenerte en el equipo. En BEX Soluciones nos dedicamos a transformar la manera en la que las empresas gestionan su distribución y fuerza de ventas móvil.</p>'])],
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'Nuestro Propósito', 'description' => 'Conocimiento que impulsa a tu empresa. Creemos en la tecnología como facilitador operativo.'])],
                ]
            ],
            [
                'title' => '1.2 ¿Qué hace BEX?',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Nuestro Core Business'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>BEX provee soluciones móviles que se integran directamente con el ERP de nuestros clientes. Permitimos a los vendedores en calle realizar pedidos, consultar inventario, aplicar precios y gestionar cartera sin depender de estar en la oficina.</p>'])],
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'El Puente de Datos', 'description' => 'No reemplazamos al ERP, somos una extensión móvil especializada en ventas.'])],
                ]
            ],
            [
                'title' => '1.3 Soluciones tecnológicas BEX',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'El Ecosistema'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Nuestro ecosistema está compuesto por la Aplicación Móvil (Android), la Web Administrativa para gestión y reportes, y el motor de Integraciones que comunica BEX con el ERP del cliente.</p>'])],
                    ['type' => 'video', 'content' => 'https://scribehow.com/embed-preview/Manual_Reporteria_Web_Bexmovil__JsiWv5bSQRi43Fww9M78bg?as=video&size=flexible&voice=echo&scaleMode=contain'],
                    ['type' => 'ACTIVITY', 'content' => json_encode(['prompt' => 'Nombra los tres componentes principales del ecosistema tecnológico BEX.'])],
                ]
            ],
            [
                'title' => '1.4 Cultura y valores',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Nuestra Cultura'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Trabajamos bajo principios de responsabilidad, trazabilidad y enfoque en soluciones. Para nosotros, cada ticket no es solo una falla técnica, sino un obstáculo en las ventas de nuestro cliente que debemos diagnosticar y resolver.</p>'])],
                ]
            ],
            [
                'title' => '1.5 El rol del colaborador',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'Trazabilidad ante todo'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Independientemente del área, todo colaborador de BEX debe dejar constancia documentada de sus acciones. Usamos Bitrix como nuestra única fuente de verdad para la atención de casos.</p>'])],
                    ['type' => 'WARNING', 'content' => json_encode(['text' => 'Si no está documentado en el ticket, nunca sucedió.'])],
                ]
            ],
            [
                'title' => '1.6 El rol del consultor',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => 'El Médico General del Software'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>El consultor es el primer contacto técnico. Su misión principal <strong>NO es escalar el caso</strong>, sino <strong>diagnosticar el origen del problema</strong>.</p>'])],
                    ['type' => 'KEY_CONCEPT', 'content' => json_encode(['title' => 'Diagnóstico > Escalamiento', 'description' => 'Un buen consultor investiga los datos (planos, tablas, ERP) antes de asignar a desarrollo o integraciones.'])],
                ]
            ],
            [
                'title' => '1.7 La importancia del diagnóstico',
                'blocks' => [
                    ['type' => 'TITLE', 'content' => json_encode(['text' => '¿Por qué diagnosticamos?'])],
                    ['type' => 'TEXT', 'content' => json_encode(['html' => '<p>Escalar un caso sin diagnosticar genera cuellos de botella en áreas especializadas. Cuando diagnosticas correctamente, si descubres que es un error de configuración del cliente, el caso se resuelve inmediatamente sin requerir tiempo de programación.</p>'])],
                    ['type' => 'ACTIVITY', 'content' => json_encode(['prompt' => 'Reflexión: ¿Qué sucede cuando un consultor transfiere un caso de "Cliente no aparece" directamente a Soporte App sin revisar los planos?'])],
                    ['type' => 'QUESTION', 'content' => json_encode(['question' => '¿Cuál es el objetivo principal del consultor?', 'options' => ['Cerrar tickets rápido', 'Diagnosticar correctamente', 'Escalar a desarrollo', 'Programar código'], 'correct_index' => 1])],
                ]
            ],
        ];

        foreach ($lessonsData as $lessonIndex => $lessonData) {
            $lesson = Lesson::create([
                'module_id' => $module->id,
                'title' => $lessonData['title'],
                'slug' => Str::slug($lessonData['title']),
                'order' => $lessonIndex + 1,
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
