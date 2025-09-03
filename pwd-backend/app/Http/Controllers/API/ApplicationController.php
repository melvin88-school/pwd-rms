<?php
// app/Http/Controllers/API/ApplicationController.php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\User;
use App\Models\PWDMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class ApplicationController extends Controller
{
    public function index()
    {
        $applications = Application::with('pwdMember.user')->get();
        return response()->json($applications);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'firstName' => 'required|string|max:50',
            'lastName' => 'required|string|max:50',
            'birthDate' => 'required|date',
            'gender' => 'required|string|max:10',
            'disabilityType' => 'required|string|max:100',
            'address' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'contactNumber' => 'required|string|max:20',
            'idType' => 'required|string|max:50',
            'idNumber' => 'required|string|max:50',
            'medicalCertificate' => 'required|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'barangayClearance' => 'required|file|mimes:pdf,jpg,jpeg,png|max:2048',
            'submissionDate' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        // Handle file uploads
        $medicalCertificatePath = $request->file('medicalCertificate')->store('medical_certificates');
        $barangayClearancePath = $request->file('barangayClearance')->store('barangay_clearances');

        $application = Application::create([
            'pwdID' => null, // Will be set when PWD member is created
            'firstName' => $request->firstName,
            'lastName' => $request->lastName,
            'birthDate' => $request->birthDate,
            'gender' => $request->gender,
            'disabilityType' => $request->disabilityType,
            'address' => $request->address,
            'email' => $request->email,
            'contactNumber' => $request->contactNumber,
            'idType' => $request->idType,
            'idNumber' => $request->idNumber,
            'medicalCertificate' => $medicalCertificatePath,
            'barangayClearance' => $barangayClearancePath,
            'submissionDate' => $request->submissionDate,
            'status' => 'Pending',
            'remarks' => 'Application submitted for review'
        ]);

        return response()->json($application, 201);
    }

    public function show($id)
    {
        $application = Application::find($id);
        
        if (!$application) {
            return response()->json(['message' => 'Application not found'], 404);
        }
        
        return response()->json($application);
    }

    public function update(Request $request, $id)
    {
        $application = Application::find($id);
        
        if (!$application) {
            return response()->json(['message' => 'Application not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'firstName' => 'sometimes|required|string|max:50',
            'lastName' => 'sometimes|required|string|max:50',
            'birthDate' => 'sometimes|required|date',
            'gender' => 'sometimes|required|string|max:10',
            'disabilityType' => 'sometimes|required|string|max:100',
            'address' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|unique:users,email,' . $application->email . ',email',
            'contactNumber' => 'sometimes|required|string|max:20',
            'idType' => 'sometimes|required|string|max:50',
            'idNumber' => 'sometimes|required|string|max:50',
            'submissionDate' => 'sometimes|required|date',
            'remarks' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $application->update($request->all());

        return response()->json($application);
    }

    public function destroy($id)
    {
        $application = Application::find($id);
        
        if (!$application) {
            return response()->json(['message' => 'Application not found'], 404);
        }

        $application->delete();

        return response()->json(['message' => 'Application deleted successfully']);
    }

    public function updateStatus(Request $request, $id)
    {
        $application = Application::find($id);
        
        if (!$application) {
            return response()->json(['message' => 'Application not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'required|in:Pending,Approved,Rejected',
            'remarks' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $application->update([
            'status' => $request->status,
            'remarks' => $request->remarks ?? $application->remarks,
        ]);

        // If application is approved, create user and PWD member accounts
        if ($request->status === 'Approved') {
            $this->createUserFromApplication($application);
        }

        return response()->json($application);
    }

    private function createUserFromApplication(Application $application)
    {
        // Generate a random username and password
        $username = strtolower($application->firstName . $application->lastName . rand(100, 999));
        $password = Str::random(10);

        // Create user account
        $user = User::create([
            'username' => $username,
            'email' => $application->email,
            'passwordHash' => Hash::make($password),
            'role' => 'PWDMember',
            'status' => 'active'
        ]);

        // Create PWD member record
        $pwdMember = PWDMember::create([
            'userID' => $user->userID,
            'firstName' => $application->firstName,
            'lastName' => $application->lastName,
            'birthDate' => $application->birthDate,
            'gender' => $application->gender,
            'disabilityType' => $application->disabilityType,
            'address' => $application->address,
        ]);

        // Update application with the created PWD member ID
        $application->update(['pwdID' => $user->userID]);

        // TODO: Send email with credentials to the applicant
        // This would typically use Laravel's notification system
        // to send an email with the username and password

        return $user;
    }
}