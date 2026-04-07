<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;
    public $timestamps = false;
    protected $table = 'db_product';
    public function images()
{
    return $this->hasMany(ImageProduct::class, 'product_id');
}
}
