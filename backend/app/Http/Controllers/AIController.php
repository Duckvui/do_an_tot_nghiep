<?php

namespace App\Http\Controllers;

use App\Models\BacSi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AIController extends Controller
{
    public function analyze(Request $request)
    {
        $request->validate([
            'symptom' => 'required|string'
        ]);

        $prompt = "
Bạn là AI hỗ trợ y tế.

Triệu chứng:

{$request->symptom}

Chỉ trả JSON.

{
    \"benh_co_the\": [],
    \"chuyen_khoa\": \"\",
    \"khuyen_nghi\": \"\"
}
";

        $response = Http::withHeaders([

            'Authorization' => 'Bearer ' . env('OPENROUTER_API_KEY'),

            'Content-Type' => 'application/json',

            'HTTP-Referer' => 'http://localhost',

            'X-Title' => 'QL Phong Kham'

        ])->post(

            'https://openrouter.ai/api/v1/chat/completions',

           [
    "model" => "google/gemini-2.5-flash",

    "max_tokens" => 500,

    "temperature" => 0.3,

    "messages" => [
        [
            "role" => "user",
            "content" => $prompt
        ]
    ]
]
        );

        if (!$response->successful()) {

            return response()->json([

                "error" => $response->json()

            ], 500);

        }

        $text = $response["choices"][0]["message"]["content"];

        $text = str_replace("```json", "", $text);

        $text = str_replace("```", "", $text);

        $ai = json_decode(trim($text), true);

        if (!$ai) {

            return response()->json([

                "message" => "Không đọc được JSON",

                "raw" => $text

            ]);

        }

        $bacSi = BacSi::with("dichVus")

            ->where(

                "chuyen_khoa",

                $ai["chuyen_khoa"] ?? ""

            )

            ->get();

        return response()->json([

            "ai" => $ai,

            "bac_si" => $bacSi

        ]);
    }
}