<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->unsignedBigInteger('mydoc_user_id')->nullable()->unique()->after('id');
            $table->unsignedBigInteger('branch_id')->nullable();
            $table->string('fio')->nullable();
            $table->boolean('is_teen')->nullable();
            $table->text('description')->nullable();
            $table->string('dob')->nullable();
            $table->integer('sex')->nullable();
            $table->string('phone')->nullable()->index();
            $table->string('iin')->nullable();
            $table->boolean('resident')->nullable();
            $table->string('passport')->nullable();
            $table->text('address')->nullable();
            $table->string('flat_num')->nullable();
            $table->unsignedBigInteger('createdate')->nullable();
            $table->string('pac_city')->nullable();
            $table->boolean('online_access')->nullable();
            $table->boolean('send_notice')->nullable();
            $table->boolean('reg_from')->nullable();
            $table->string('last_update_time')->nullable()->index();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['mydoc_user_id']);
            $table->dropIndex(['phone']);
            $table->dropIndex(['last_update_time']);
            $table->dropColumn([
                'mydoc_user_id', 'branch_id', 'fio', 'is_teen', 'description', 'dob',
                'sex', 'phone', 'iin', 'resident', 'passport', 'address', 'flat_num',
                'createdate', 'pac_city', 'online_access', 'send_notice', 'reg_from',
                'last_update_time',
            ]);
        });
    }
};
