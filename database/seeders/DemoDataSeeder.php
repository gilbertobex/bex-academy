<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Company;
use App\Models\License;
use App\Models\LearningPath;
use App\Models\Course;
use App\Models\Module;
use App\Models\Lesson;
use App\Models\ContentBlock;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Option;
use App\Models\WikiSpace;
use App\Models\WikiCategory;
use App\Models\WikiArticle;
use App\Models\WikiAccessGrant;
use App\Models\DiagnosticTest;
use App\Models\DiagnosticQuestion;
use App\Models\DiagnosticOption;
use Spatie\Permission\Models\Role;

class DemoDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create External Company
        $company = Company::firstOrCreate(
            ['contact_email' => 'contact@acme.com'],
            [
                'name' => 'Acme Corporation',
                'tax_id' => '900123456-7',
                'status' => 'ACTIVE',
            ]
        );

        // 2. Create Active License for Company
        $license = License::firstOrCreate(
            ['company_id' => $company->id, 'name' => 'BEX Enterprise Plan'],
            [
                'type' => 'FULL_ACCESS',
                'start_date' => now()->subDays(5),
                'end_date' => now()->addYear(),
                'status' => 'ACTIVE',
            ]
        );

        // 3. Create Users
        $externalUserRole = Role::firstOrCreate(['name' => 'EXTERNAL_USER']);
        
        $student = User::firstOrCreate(
            ['email' => 'student@acme.com'],
            [
                'name' => 'John',
                'last_name' => 'Doe',
                'password' => Hash::make('password'),
                'type' => 'EXTERNAL',
                'company_id' => $company->id,
            ]
        );
        $student->assignRole($externalUserRole);

        $adminUserRole = Role::firstOrCreate(['name' => 'SUPER_ADMIN']);
        $admin = User::firstOrCreate(
            ['email' => 'admin@bex.com'],
            [
                'name' => 'Admin',
                'last_name' => 'BEX',
                'password' => Hash::make('password'),
                'type' => 'INTERNAL',
            ]
        );
        $admin->assignRole($adminUserRole);

        // 4. Create Learning Path & Courses
        $path = LearningPath::firstOrCreate(
            ['slug' => 'consultor-bex-onboarding'],
            [
                'title' => 'Consultor BEX - Onboarding Inicial',
                'description' => 'La ruta esencial para entender cómo implementamos soluciones de software de clase mundial en BEX.',
                'status' => 'PUBLISHED',
                'created_by' => $admin->id,
            ]
        );

        // Link license to the learning path
        $license->learningPaths()->syncWithoutDetaching([$path->id]);

        $course = Course::firstOrCreate(
            ['slug' => 'fundamentos-bex-solutions'],
            [
                'learning_path_id' => $path->id,
                'title' => 'Fundamentos de BEX Solutions',
                'description' => 'Una inmersión profunda en la cultura BEX y nuestras metodologías de trabajo ágil.',
                'status' => 'PUBLISHED',
                'created_by' => $admin->id,
            ]
        );

        $module1 = Module::firstOrCreate(
            ['course_id' => $course->id, 'title' => 'Conociendo a BEX'],
            ['slug' => 'conociendo-a-bex', 'order' => 1, 'created_by' => $admin->id]
        );

        $lesson1 = Lesson::firstOrCreate(
            ['slug' => 'historia-y-mision'],
            [
                'module_id' => $module1->id,
                'title' => 'Historia y Misión de la Compañía',
                'order' => 1,
                'created_by' => $admin->id,
            ]
        );

        ContentBlock::firstOrCreate(['blockable_id' => $lesson1->id, 'blockable_type' => Lesson::class, 'order' => 1], ['type' => 'TITLE', 'content' => ['text' => 'El origen de la innovación']]);
        ContentBlock::firstOrCreate(['blockable_id' => $lesson1->id, 'blockable_type' => Lesson::class, 'order' => 2], ['type' => 'TEXT', 'content' => ['html' => '<p>BEX nace de la necesidad de modernizar los procesos empresariales a través de software intuitivo, potente y escalable.</p>']]);
        ContentBlock::firstOrCreate(['blockable_id' => $lesson1->id, 'blockable_type' => Lesson::class, 'order' => 3], ['type' => 'video', 'content' => 'https://www.youtube.com/embed/dQw4w9WgXcQ']);

        $lesson2 = Lesson::firstOrCreate(
            ['slug' => 'valores-clave'],
            [
                'module_id' => $module1->id,
                'title' => 'Nuestros Valores Clave',
                'order' => 2,
                'created_by' => $admin->id,
            ]
        );

        ContentBlock::firstOrCreate(['blockable_id' => $lesson2->id, 'blockable_type' => Lesson::class, 'order' => 1], ['type' => 'KEY_CONCEPT', 'content' => ['title' => 'Agilidad Radical', 'description' => 'Entregamos valor rápido y nos adaptamos a los cambios.']]);

        // Create a Quiz
        $quiz = Quiz::firstOrCreate(
            ['course_id' => $course->id, 'title' => 'Evaluación de Fundamentos BEX'],
            [
                'description' => 'Prueba tus conocimientos sobre la cultura BEX.',
                'min_score_to_pass' => 80,
                'is_active' => true,
            ]
        );

        $question1 = Question::firstOrCreate(
            ['quiz_id' => $quiz->id, 'question_text' => '¿Cuál es el valor principal de BEX Solutions?'],
            [
                'correct_answer' => 'opt_2',
                'order' => 1,
                'options' => [
                    ['id' => 'opt_1', 'text' => 'Programar rápido y sin pruebas'],
                    ['id' => 'opt_2', 'text' => 'Entregar valor real a través de innovación']
                ]
            ]
        );


        // 5. Create Diagnostic Test
        $diagnostic = DiagnosticTest::firstOrCreate(
            ['slug' => 'madurez-digital-bex'],
            [
                'title' => 'Diagnóstico de Madurez Digital BEX',
                'description' => 'Mide qué tan preparada está tu empresa para la automatización de procesos y el escalamiento tecnológico.',
                'is_active' => true,
            ]
        );

        $dq1 = DiagnosticQuestion::firstOrCreate(
            ['diagnostic_test_id' => $diagnostic->id, 'question_text' => '¿Cómo gestionan actualmente la información de sus clientes?'],
            [
                'category' => 'Procesos',
                'order' => 1,
            ]
        );
        DiagnosticOption::firstOrCreate(['diagnostic_question_id' => $dq1->id, 'option_text' => 'En cuadernos o memoria.'], ['score_value' => 0, 'order' => 1]);
        DiagnosticOption::firstOrCreate(['diagnostic_question_id' => $dq1->id, 'option_text' => 'En hojas de cálculo desconectadas (Excel).'], ['score_value' => 10, 'order' => 2]);
        DiagnosticOption::firstOrCreate(['diagnostic_question_id' => $dq1->id, 'option_text' => 'Usamos un CRM en la nube centralizado.'], ['score_value' => 25, 'order' => 3]);

        $dq2 = DiagnosticQuestion::firstOrCreate(
            ['diagnostic_test_id' => $diagnostic->id, 'question_text' => '¿Qué tan automatizado está su proceso de facturación?'],
            [
                'category' => 'Finanzas',
                'order' => 2,
            ]
        );
        DiagnosticOption::firstOrCreate(['diagnostic_question_id' => $dq2->id, 'option_text' => '100% manual.'], ['score_value' => 0, 'order' => 1]);
        DiagnosticOption::firstOrCreate(['diagnostic_question_id' => $dq2->id, 'option_text' => 'Parcialmente (usamos software, pero pasamos datos a mano).'], ['score_value' => 15, 'order' => 2]);
        DiagnosticOption::firstOrCreate(['diagnostic_question_id' => $dq2->id, 'option_text' => 'Totalmente automatizado e integrado al ERP.'], ['score_value' => 35, 'order' => 3]);


        // 6. Create WikiBEX Content
        $space = WikiSpace::firstOrCreate(
            ['slug' => 'wiki-productos'],
            [
                'name' => 'Wiki Interna de Productos',
                'description' => 'Documentación oficial de todas las herramientas construidas por BEX.',
                'is_private' => true,
            ]
        );

        // Grant access to Acme Corp
        WikiAccessGrant::firstOrCreate([
            'grantable_type' => WikiSpace::class,
            'grantable_id' => $space->id,
            'assignee_type' => Company::class,
            'assignee_id' => $company->id,
        ]);

        $category = WikiCategory::firstOrCreate(
            ['wiki_space_id' => $space->id, 'slug' => 'manuales-usuario'],
            [
                'name' => 'Manuales de Usuario',
                'order' => 1,
            ]
        );

        WikiArticle::firstOrCreate(
            ['slug' => 'configurar-primer-proyecto'],
            [
                'wiki_category_id' => $category->id,
                'title' => 'Cómo configurar tu primer proyecto en el ERP',
                'content' => "<h1>Bienvenidos al ERP</h1><p>Para crear un proyecto, sigue estos pasos:</p><ul><li>Ve a la pestaña de proyectos.</li><li>Haz clic en Nuevo.</li></ul>",
                'status' => 'PUBLISHED',
                'views_count' => 150,
                'author_id' => $admin->id,
            ]
        );
    }
}
