<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BarangayPresident extends Model
{
    use HasFactory;

    protected $primaryKey = 'userID';
    public $incrementing = false;

    protected $fillable = [
        'userID',
        'barangayID'
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }

    public function announcements()
    {
        return $this->hasMany(Announcement::class, 'authorID', 'userID');
    }
}