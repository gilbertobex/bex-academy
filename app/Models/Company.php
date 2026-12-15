<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Company extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'tax_id',
        'internal_code',
        'status',
        'contact_email',
        'contact_phone',
    ];

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function licenses()
    {
        return $this->hasMany(License::class);
    }

    protected static function booted(): void
    {
        static::addGlobalScope(new \App\Models\Scopes\CompanyIsolationScope);
    }
}
