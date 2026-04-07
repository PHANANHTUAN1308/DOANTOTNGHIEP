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
        Schema::create('db_coupons', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique(); 
            $table->decimal('discount', 10, 2); 
            $table->dateTime('start_date'); 
            $table->dateTime('end_date'); 
            $table->text('conditions')->nullable(); 
            $table->string('type'); 
            $table->json('related_products')->nullable();
            $table->integer('quantity')->default(0);
            $table->tinyInteger('status')->default(1);
            $table->string('source');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('db_coupons');
    }
};
