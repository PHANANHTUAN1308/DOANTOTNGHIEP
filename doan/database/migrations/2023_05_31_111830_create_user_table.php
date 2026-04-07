<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('db_user', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('phone');
            $table->string('image',1000);
            $table->string('username')->unique();
            $table->string('password');
            $table->string('address');
            $table->string('roles');
            $table->string('country')->nullable();
            $table->date('birthday')->nullable();
            
            $table->unsignedInteger('created_by')->default(1);
            $table->timestamps();
            $table->unsignedInteger('updated_by')->nullable();
            $table->tinyInteger('status')->default(2);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('db_user');
    }
};
