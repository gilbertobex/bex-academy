<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class CheckLicenseExpiration extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'licenses:check-expiration';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Updates the status of licenses based on their end dates.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $today = now()->startOfDay();
        
        // 1. Mark as EXPIRED any license where end_date is in the past
        $expiredCount = \App\Models\License::whereIn('status', ['ACTIVE', 'EXPIRING'])
            ->whereDate('end_date', '<', $today)
            ->update(['status' => 'EXPIRED']);

        // 2. Mark as EXPIRING any license where end_date is within the next 7 days
        $sevenDaysFromNow = now()->addDays(7)->endOfDay();
        $expiringCount = \App\Models\License::where('status', 'ACTIVE')
            ->whereDate('end_date', '>=', $today)
            ->whereDate('end_date', '<=', $sevenDaysFromNow)
            ->update(['status' => 'EXPIRING']);

        // 3. Mark as ACTIVE any scheduled license whose start date has arrived
        $activatedCount = \App\Models\License::where('status', 'SCHEDULED')
            ->whereDate('start_date', '<=', $today)
            ->whereDate('end_date', '>=', $today)
            ->update(['status' => 'ACTIVE']);

        $this->info("Licenses updated: {$expiredCount} expired, {$expiringCount} expiring, {$activatedCount} activated.");
    }
}
