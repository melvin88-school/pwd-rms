<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Announcement extends Model
{
    use HasFactory;

    protected $primaryKey = 'announcementID';
    
    protected $fillable = [
        'authorID',
        'title',
        'content',
        'targetAudience',
        'datePosted'
    ];

    protected $casts = [
        'datePosted' => 'date'
    ];

    // Relationships
    public function author()
    {
        return $this->belongsTo(BarangayPresident::class, 'authorID', 'userID');
    }
}