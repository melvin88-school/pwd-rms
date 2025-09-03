<?php
// app/Http/Controllers/API/AnnouncementController.php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AnnouncementController extends Controller
{
    public function index()
    {
        $announcements = Announcement::with('author.user')->get();
        return response()->json($announcements);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'authorID' => 'required|exists:barangay_presidents,userID',
            'title' => 'required|string|max:100',
            'content' => 'required|string',
            'targetAudience' => 'required|string|max:100',
            'datePosted' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $announcement = Announcement::create($request->all());

        return response()->json($announcement->load('author.user'), 201);
    }

    public function show($id)
    {
        $announcement = Announcement::with('author.user')->find($id);
        
        if (!$announcement) {
            return response()->json(['message' => 'Announcement not found'], 404);
        }
        
        return response()->json($announcement);
    }

    public function update(Request $request, $id)
    {
        $announcement = Announcement::find($id);
        
        if (!$announcement) {
            return response()->json(['message' => 'Announcement not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:100',
            'content' => 'sometimes|required|string',
            'targetAudience' => 'sometimes|required|string|max:100',
            'datePosted' => 'sometimes|required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $announcement->update($request->all());

        return response()->json($announcement->load('author.user'));
    }

    public function destroy($id)
    {
        $announcement = Announcement::find($id);
        
        if (!$announcement) {
            return response()->json(['message' => 'Announcement not found'], 404);
        }

        $announcement->delete();

        return response()->json(['message' => 'Announcement deleted successfully']);
    }

    public function getByAudience($audience)
    {
        $announcements = Announcement::with('author.user')
            ->where('targetAudience', $audience)
            ->get();
            
        return response()->json($announcements);
    }
}