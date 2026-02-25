<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Movie extends Model
{
    protected $fillable = ['title', 'poster_url'];

    public function seats(): HasMany
    {
        return $this->hasMany(Seat::class);
    }
}
