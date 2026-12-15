<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WikiAccessGrant extends Model
{
    //
    protected $fillable = [
        'grantable_type',
        'grantable_id',
        'assignee_type',
        'assignee_id',
    ];

    public function grantable()
    {
        return $this->morphTo();
    }

    public function assignee()
    {
        return $this->morphTo();
    }
}
