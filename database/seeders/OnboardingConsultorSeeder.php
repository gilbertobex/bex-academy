<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\LearningPath;
use App\Models\Course;
use App\Models\Module;
use App\Models\User;
use Illuminate\Support\Str;

class OnboardingConsultorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Obtener el usuario admin como creador
        $admin = User::first();
        $adminId = $admin ? $admin->id : 1;

        // Crear la Ruta de Aprendizaje
        $learningPath = LearningPath::firstOrCreate(
            ['slug' => Str::slug('ONBOARDING — CONSULTOR BEX')],
            [
                'title' => 'ONBOARDING — CONSULTOR BEX',
                'description' => 'El objetivo es que una persona nueva pueda pasar progresivamente de no conocer BEX a ser capaz de diagnosticar y resolver casos prácticos.',
                'status' => 'published',
                'created_by' => $adminId,
            ]
        );

        $coursesData = [
            [
                'title' => 'CURSO 1: Bienvenido a BEX',
                'description' => 'Inmersión cultural, rol del consultor y valores de BEX Academy.',
                'modules' => ['Inmersión Cultural']
            ],
            [
                'title' => 'CURSO 2: BEX Móvil',
                'description' => 'Entendimiento integral de la aplicación, su propósito y principales funcionalidades.',
                'modules' => ['Fundamentos de la Herramienta', 'Funcionalidades Core', 'Arquitectura']
            ],
            [
                'title' => 'CURSO 3: Ecosistema BEX e Integraciones',
                'description' => 'Comprender cómo viaja la información desde el ERP hasta la aplicación.',
                'modules' => ['Flujo de la Información']
            ],
            [
                'title' => 'CURSO 4: Datos Maestros',
                'description' => 'Análisis de las entidades clave: Clientes, Vendedores, Cartera, Precios, Inventario, Productos.',
                'modules' => ['Entidades Core']
            ],
            [
                'title' => 'CURSO 5: Metodología del Consultor',
                'description' => 'Técnicas fundamentales para el diagnóstico de casos, identificación del problema y escalamiento adecuado.',
                'modules' => ['El Arte del Diagnóstico']
            ],
            [
                'title' => 'CURSO 6: Flujo de Diagnóstico',
                'description' => 'Árboles de decisión interactivos para la resolución estructurada de casos.',
                'modules' => ['Árboles de Decisión']
            ],
            [
                'title' => 'CURSO 7: Clientes (Casos Prácticos)',
                'description' => 'Resolución de incidencias documentadas relacionadas con Clientes.',
                'modules' => ['Resolución de Incidencias']
            ],
            [
                'title' => 'CURSO 8: Productos e Inventario (Casos Prácticos)',
                'description' => 'Resolución de incidencias documentadas relacionadas con Productos e Inventario.',
                'modules' => ['Resolución de Incidencias']
            ],
            [
                'title' => 'CURSO 9: Precios (Casos Prácticos)',
                'description' => 'Resolución de incidencias documentadas relacionadas con Precios.',
                'modules' => ['Resolución de Incidencias']
            ],
            [
                'title' => 'CURSO 10: Pedidos (Casos Prácticos)',
                'description' => 'Resolución de incidencias documentadas relacionadas con Pedidos.',
                'modules' => ['Resolución de Incidencias']
            ],
            [
                'title' => 'CURSO 11: Sincronización (Casos Prácticos)',
                'description' => 'Resolución de incidencias documentadas relacionadas con la Sincronización.',
                'modules' => ['Resolución de Incidencias']
            ],
            [
                'title' => 'CURSO 12: Web Admin y Herramientas',
                'description' => 'Uso avanzado del Gestor de Archivos, Importaciones, Web de Informes y más.',
                'modules' => ['Navegación y Uso']
            ],
            [
                'title' => 'CURSO 13: Bitrix y Gestión de Casos',
                'description' => 'Trazabilidad, estados y gestión efectiva en Bitrix.',
                'modules' => ['Trazabilidad']
            ],
            [
                'title' => 'CURSO 14: SLA y Prioridades',
                'description' => 'Acuerdos de Nivel de Servicio para la priorización y atención de casos.',
                'modules' => ['Acuerdos de Servicio']
            ],
            [
                'title' => 'CURSO 15: Centro de Diagnóstico BEX',
                'description' => 'Simulador tecnológico integral para la toma de decisiones basada en casos.',
                'modules' => ['Simulador Avanzado']
            ],
            [
                'title' => 'CURSO 16: Evaluación Final',
                'description' => 'Certificación: Examen compuesto por conocimientos teóricos, de procesos y diagnóstico práctico.',
                'modules' => ['Certificación']
            ],
        ];

        foreach ($coursesData as $courseIndex => $courseItem) {
            $course = Course::create([
                'learning_path_id' => $learningPath->id,
                'title' => $courseItem['title'],
                'slug' => Str::slug($courseItem['title']),
                'description' => $courseItem['description'],
                'order' => $courseIndex + 1,
                'status' => 'published',
                'created_by' => $adminId,
            ]);

            foreach ($courseItem['modules'] as $moduleIndex => $moduleTitle) {
                Module::create([
                    'course_id' => $course->id,
                    'title' => $moduleTitle,
                    'slug' => Str::slug($moduleTitle . ' ' . $course->id),
                    'description' => 'Módulo: ' . $moduleTitle,
                    'order' => $moduleIndex + 1,
                    'created_by' => $adminId,
                ]);
            }
        }
    }
}
