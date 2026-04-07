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
        Schema::create('db_banner', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('link');
            $table->string('slug');
            $table->string('title')->nullable();
            $table->string('image',1000);
            $table->string('content',1000)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('db_banner');
    }
};
