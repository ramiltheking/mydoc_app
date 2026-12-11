<?php

namespace App\Services;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;

class MyDocPatientService
{
    public function findByPhone(string $phone): Response
    {
        return Http::acceptJson()
            ->withHeaders([
                'Authorization' => config('app.mydoc.api.token'),
            ])
            ->get(rtrim((string) config('app.mydoc.api.url'), '/').'/patients', [
                'phone' => $phone,
            ]);
    }
}
