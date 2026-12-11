<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\MyDocPatientService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Validator;

class CheckUserController extends Controller
{
    /**
     * Метод специально так сделан, чтобы проверять данные, в случае обновления на родительском апи + создание пользователя на тонком клиенте, в случае его отстуствия
     */
    public function __invoke(Request $request, MyDocPatientService $myDoc): JsonResponse
    {
        if (is_string($request->query('phone')) && str_starts_with($request->query('phone'), ' ')) {
            $request->query->set('phone', '+'.ltrim($request->query('phone')));
        }

        $validator = Validator::make($request->query(), [
            'phone' => ['required', 'string', 'regex:/^\\+?\\d{6,20}$/'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'validationError',
                'errors' => $validator->errors(),
            ], 422);
        }

        $validated = $validator->validated();

        $response = $myDoc->findByPhone($validated['phone']);

        if (! $response->successful()) {
            return response()->json([
                'success' => false,
                'message' => 'myDocUnavailable',
            ], 502);
        }

        $patient = Arr::first($response->json('Data', []));

        if (! is_array($patient)) {
            return response()->json([
                'success' => false,
                'message' => 'error.notFoundUser',
            ], 404);
        }

        $user = User::where('mydoc_user_id', $patient['id'])->first();

        if ($user === null) {
            logger("Создание клиента в тонком сервере");
            $user = User::create($this->patientAttributes($patient) + [
                'password' => 'n65E7759', // Подставил присланную заглушку-пароль
            ]);
        } elseif ($user->last_update_time !== ($patient['last_update_time'] ?? null)) {
            $user->fill($this->patientAttributes($patient))->save();
        }

        return response()->json([
            'success' => true,
            'user' => [
                'fio' => $user->fio,
                'id' => $user->id,
            ],
        ]);
    }

    /** 
     * @param array<string, mixed> $patient 
     * */
    private function patientAttributes(array $patient): array
    {
        return Arr::only($patient, [
            'id',
            'branch_id',
            'fio',
            'is_teen',
            'description',
            'dob',
            'sex',
            'phone',
            'iin',
            'resident',
            'passport',
            'address',
            'flat_num',
            'createdate',
            'pac_city',
            'online_access',
            'send_notice',
            'reg_from',
            'last_update_time',
        ]) + ['mydoc_user_id' => $patient['id']];
    }
}
