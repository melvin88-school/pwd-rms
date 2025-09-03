<?php
// app/Models/Application.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Application extends Model
{
    use HasFactory;

    protected $primaryKey = 'applicationID';
    
    protected $fillable = [
        'pwdID',
        'firstName',
        'lastName',
        'birthDate',
        'gender',
        'disabilityType',
        'address',
        'email',
        'contactNumber',
        'idType',
        'idNumber',
        'medicalCertificate',
        'barangayClearance',
        'submissionDate',
        'status',
        'remarks'
    ];

    protected $casts = [
        'submissionDate' => 'date',
        'birthDate' => 'date',
        'status' => 'string'
    ];

    // Relationships
    public function pwdMember()
    {
        return $this->belongsTo(PWDMember::class, 'pwdID', 'userID');
    }

    // Scopes
    public function scopePending($query)
    {
        return $query->where('status', 'Pending');
    }

    public function scopeApproved($query)
    {
        return $query->where('status', 'Approved');
    }

    public function scopeRejected($query)
    {
        return $query->where('status', 'Rejected');
    }
}