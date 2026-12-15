<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$pub = App\Models\WikiPublication::first();
$pub->load('blocks');
file_put_contents('test_pub.json', json_encode($pub));
