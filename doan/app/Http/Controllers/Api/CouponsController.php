<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Coupon;

class CouponController extends Controller
{
    public function store(Request $request)
    {
        $coupon = new Coupon();
        $coupon->code = $request->code;
        $coupon->discount = $request->discount;
        $coupon->start_date = $request->start_date;
        $coupon->end_date = $request->end_date;
        $coupon->conditions = $request->conditions;
        $coupon->type = $request->type;
        $coupon->related_products = $request->related_products;
        $coupon->quantity = $request->quantity;
        $coupon->status = $request->status;
        $coupon->source = $request->source;
        
        $coupon->save();

        return response()->json([
            'success' => true,
            'message' => 'Coupon created successfully',
            'data' => $coupon
        ], 201);
    }
    public function update(Request $request, $id)
{
    $coupon = Coupon::find($id);

    if ($coupon) {
        $coupon->code = $request->code;
        $coupon->discount = $request->discount;
        $coupon->start_date = $request->start_date;
        $coupon->end_date = $request->end_date;
        $coupon->conditions = $request->conditions;
        $coupon->type = $request->type;
        $coupon->related_products = $request->related_products;
        $coupon->quantity = $request->quantity;
        $coupon->status = $request->status;
        $coupon->source = $request->source;

        $coupon->save();

        return response()->json([
            'success' => true,
            'message' => 'Coupon updated successfully',
            'data' => $coupon
        ], 200);
    } else {
        return response()->json([
            'success' => false,
            'message' => 'Coupon not found'
        ], 404);
    }
}
    public function destroy($id)
    {
    $coupon=Coupon::find($id);
    if($coupon==null){
        return response()->json(
            ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
            404
        );
    }
    $coupon->delete();
    return response()->json(
        ['success' => true, 'message' => 'Thành công', 'data' => $coupon],
        200
    );
}

}
