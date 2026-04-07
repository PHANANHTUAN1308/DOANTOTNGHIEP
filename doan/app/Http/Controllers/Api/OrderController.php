<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Orderdetail;
use App\Mail\ConfirmOrder;
use Illuminate\Support\Facades\Mail;
class OrderController extends Controller
{
    public function index(){
        $order = Order::all();
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $order],
            200
        );

    }

    public function show($id)
    {
        $order = Order::find($id);
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $order],
            200
        );
    }
    
    public function get_user_id($id)
    {
        $order = Order::with('orderdetail')->where("user_id", "=", $id)->get();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $order],
            200
        ); 
    }

    public function show_order($user_id)
    {
        $order = Order::where([['user_id', '=', $user_id], ['status', '=', 1]])->get();
        if ($order == null) {
            return response()->json(
                [
                    'success' => false,
                    'message' => 'Tải dữ liệu không thành công',
                    'product' => null
                ],
                404
            );
        }
        return response()->json(
            [
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'product' => $order
            ],
            200
        );
    }

    protected function sendConfirmationEmail($order)
    {
        Mail::to($order->email)->send(new ConfirmOrder($order));
    }
    
    public function store(Request $request)
    {
        $order = new Order();
        $name = "DH" . now()->format('dmY') . "TC"; // Mã theo yêu cầu
        $latest_order = Order::where('name', 'like', $name . '%')->latest('created_at')->first(); // Lấy đơn hàng cuối cùng
        $suffix = ($latest_order) ? intval(substr($latest_order->name, -2)) + 1 : 1; // Số tiếp theo
        $name .= str_pad($suffix, 2, '0', STR_PAD_LEFT); // Số đủ 2 chữ số
        $order->name = $name;
        $order->name_user = $request->name_user;
        $order->address = $request->address;
        $order->totalprice = $request->totalprice;
        $order->note = $request->note;
        $order->email = $request->email;
        $order->phone = $request->phone;
        $order->user_id = $request->user_id;
        $order->created_at = now();
        $order->created_by = 1;
        $order->status = $request->status;
        
        $order->save();

        $this->sendConfirmationEmail($order);
        return response()->json(['success' => true, 'message' => 'Thành công', 'data' => $order], 201);
    }

    public function update(Request $request, $id)
    {
        $order = Order::find($id);
        $name = "DH" . now()->format('dmY') . "TC"; // Mã theo yêu cầu
        $latest_order = Order::where('name', 'like', $name . '%')->latest('created_at')->first(); // Lấy đơn hàng cuối cùng
        $suffix = ($latest_order) ? intval(substr($latest_order->name, -2)) + 1 : 1; // Số tiếp theo
        $name .= str_pad($suffix, 2, '0', STR_PAD_LEFT); // Số đủ 2 chữ số
        $order->name = $name;
        $order->address = $request->address;
        $order->name_user = $request->name_user;
        $order->totalprice = $request->totalprice;
        $order->note = $request->note;
        $order->email = $request->email;
        $order->phone = $request->phone;
        $order->user_id = $request->user_id;
        $order->updated_at = now();
        $order->updated_by = 1;
        $order->status = $request->status;
        $order->save();

        return response()->json(['success' => true, 'message' => 'Thành công', 'data' => $order], 200);
    }

    public function destroy($id)
    {
        $order = Order::find($id);
        if ($order == null) {
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $order->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $order],
            200
        );
    }

}

