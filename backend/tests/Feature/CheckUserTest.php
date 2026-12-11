<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class CheckUserTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_stores_a_patient_and_returns_a_local_user(): void
    {
        config()->set('app.mydoc.api.url', 'https://mydoc.test/api');
        config()->set('app.mydoc.api.token', 'shared-token');

        Http::fake([
            'https://mydoc.test/api/patients*' => Http::response([
                'IsSuccess' => true,
                'Error' => null,
                'Data' => [[
                    'id' => 169123,
                    'branch_id' => 2,
                    'fio' => 'Петров Кирил Иванович',
                    'is_teen' => 0,
                    'description' => '',
                    'dob' => '01.01.2000',
                    'sex' => 0,
                    'phone' => '77777888888',
                    'iin' => '888888895376',
                    'resident' => 0,
                    'passport' => '4567890',
                    'address' => 'Павлодар',
                    'flat_num' => '',
                    'createdate' => 1796890860,
                    'pac_city' => null,
                    'online_access' => 1,
                    'send_notice' => 1,
                    'reg_from' => 0,
                    'last_update_time' => '2026-12-11 09:38:14',
                ]],
            ]),
        ]);

        $response = $this->getJson('/api/check-user?phone=+77777888888');

        $response->assertOk()->assertJsonPath('success', true)
            ->assertJsonPath('user.fio', 'Петров Кирил Иванович');

        $this->assertDatabaseHas('users', [
            'mydoc_user_id' => 169123,
            'last_update_time' => '2026-12-11 09:38:14',
        ]);
        Http::assertSent(fn ($request) => $request->hasHeader('Authorization', 'shared-token')
            && $request['phone'] === '+77777888888');
    }

    public function test_it_returns_404_when_mydoc_has_no_patient(): void
    {
        Http::fake(['*' => Http::response(['Data' => []])]);

        $this->getJson('/api/check-user?phone=77777888888')
            ->assertNotFound()
            ->assertExactJson(['success' => false, 'message' => 'notFoundUser']);
    }

    public function test_phone_is_required(): void
    {
        $this->getJson('/api/check-user')
            ->assertUnprocessable()
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'validationError')
            ->assertJsonValidationErrors('phone');
    }
}
