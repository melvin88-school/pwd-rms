<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PWDMember extends Model
{
    use HasFactory;

    protected $primaryKey = 'userID';
    public $incrementing = false;

    protected $fillable = [
        'userID',
        'firstName',
        'lastName',
        'birthDate',
        'gender',
        'disabilityType',
        'address'
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class, 'userID', 'userID');
    }

    public function applications()
    {
        return $this->hasMany(Application::class, 'pwdID', 'userID');
    }

    public function complaints()
    {
        return $this->hasMany(Complaint::class, 'pwdID', 'userID');
    }

    public function benefitClaims()
    {
        return $this->hasMany(BenefitClaim::class, 'pwdID', 'userID');
    }

    // Accessors
    public function getFullNameAttribute()
    {
        return "{$this->firstName} {$this->lastName}";
    }
}