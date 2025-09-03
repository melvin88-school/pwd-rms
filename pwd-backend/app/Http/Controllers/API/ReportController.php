<?php
// app/Http/Controllers/API/ReportController.php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Report;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReportController extends Controller
{
    public function index()
    {
        $reports = Report::with('admin.user')->get();
        return response()->json($reports);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'generatedBy' => 'required|exists:admins,userID',
            'reportType' => 'required|string|max:50',
            'generationDate' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $report = Report::create($request->all());

        return response()->json($report->load('admin.user'), 201);
    }

    public function show($id)
    {
        $report = Report::with('admin.user')->find($id);
        
        if (!$report) {
            return response()->json(['message' => 'Report not found'], 404);
        }
        
        return response()->json($report);
    }

    public function update(Request $request, $id)
    {
        $report = Report::find($id);
        
        if (!$report) {
            return response()->json(['message' => 'Report not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'reportType' => 'sometimes|required|string|max:50',
            'generationDate' => 'sometimes|required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $report->update($request->only(['reportType', 'generationDate']));

        return response()->json($report->load('admin.user'));
    }

    public function destroy($id)
    {
        $report = Report::find($id);
        
        if (!$report) {
            return response()->json(['message' => 'Report not found'], 404);
        }

        $report->delete();

        return response()->json(['message' => 'Report deleted successfully']);
    }

    public function generateReport(Request $request, $type)
    {
        // This would typically generate a specific type of report
        // For now, we'll just return a success message
        return response()->json([
            'message' => "Report of type {$type} generated successfully",
            'reportType' => $type,
            'generatedBy' => $request->user()->userID,
            'generationDate' => now()->toDateString(),
        ]);
    }
}