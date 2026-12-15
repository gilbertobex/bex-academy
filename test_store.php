<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    $req = new Illuminate\Http\Request();
    $req->merge([
        'blockable_id' => 1,
        'blockable_type' => 'App\Models\WikiPublication',
        'type' => 'heading',
        'content' => 'BexMovil GLP'
    ]);
    $controller = app('App\Http\Controllers\Admin\ContentBlockController');
    $response = $controller->store($req);
    dump("Success:");
    dump($response);
} catch (\Exception $e) {
    dump("Error:");
    dump($e->getMessage());
    dump($e->getTraceAsString());
}
