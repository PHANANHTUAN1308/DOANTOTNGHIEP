<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductSale extends Model
{
    use HasFactory;
    public function product()
{
    return $this->belongsTo(Product::class);
}
    protected $table='db_productsale';
    protected $fillable = [
        'name',
        'product_id',
        'price_sale',
        'discount',
        'status',
    ];
}