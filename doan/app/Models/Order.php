<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory;
    protected $table = 'db_order';
    public $timestamps = false;
    public function details()
    {
        return $this->hasMany(Orderdetail::class, 'order_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function orderdetail():HasMany{
        return $this->hasMany(OrderDetail::class);
    }
}