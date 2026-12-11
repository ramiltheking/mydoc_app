<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_log_in_and_request_own_profile(): void
    {
        $user = User::factory()->create([
            'password' => Hash::make('secret-password'),
        ]);

        $login = $this->postJson('/api/login', [
            'user_id' => $user->id,
            'password' => 'secret-password',
        ]);

        $login->assertOk()->assertJsonPath('success', true)->assertJsonPath('user.id', $user->id);

        $this->withToken($login->json('token'))
            ->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('user.id', $user->id);
    }

    public function test_login_rejects_invalid_password(): void
    {
        $user = User::factory()->create(['password' => Hash::make('secret-password')]);

        $this->postJson('/api/login', [
            'user_id' => $user->id,
            'password' => 'wrong-password',
        ])->assertUnauthorized()->assertJsonPath('message', 'invalidCredentials');
    }
}
