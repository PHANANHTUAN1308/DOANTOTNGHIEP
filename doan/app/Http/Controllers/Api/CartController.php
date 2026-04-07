<?php


namespace App\Http\Controllers\Api;
use Illuminate\Support\Str;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Cart;

class CartController extends Controller
{
    public function index(){
        $cart = Cart::all();
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $cart],
            200
        );

    }
    public function show($id)
    {
        $cart = Cart::find($id);
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $cart],
            200
        );
    }
    public function store(Request $request)
    {
        $data = Cart::where([['product_id', '=', $request->product_id], ['user_id', '=', $request->user_id]])->first();

        if ($data) {
            $data->quantity = $data->quantity + $request->quantity;
            $data->save();
            return response()->json(
                ['success' => true, 'message' => 'Thêm thành công', 'data' => $data],
                201
            );
        } else {
            $cart = new Cart();
            $cart->product_id = $request->product_id;
            $cart->user_id = $request->user_id;
            $cart->quantity = $request->quantity;
            $cart->save();
            return response()->json(
                ['success' => true, 'message' => 'Cập nhật thành công', 'data' => $data],
                201
            );
        }
    }
    public function update(Request $request, $id)
    {
        $cart = Cart::find($id);
        $cart->user_id = $request->user_id; //form
        $cart->product_id = $request->product_id;
        $cart->quantity = $request->quantity; //form
        $cart->save(); //Luuu vao CSDL
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $cart],
            200
        );
    }
    public function destroy($id)
    {
        $cart=Cart::find($id);
        if($cart==null){
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $cart->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $cart],
            200
        );
    }

}