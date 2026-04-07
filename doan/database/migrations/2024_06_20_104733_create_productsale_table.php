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
        Schema::create('db_productsale', function (Blueprint $table) {
            $table->id();
            $table->string('name',1000);
            $table->unsignedInteger('product_id');
            $table->double('price_sale');
            $table->unsignedInteger('discount')->default(0); 
            $table->unsignedTinyInteger('status')->default(1);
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
        Schema::dropIfExists('db_productsale');
    }
};
