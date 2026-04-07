<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Str;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Storage;

class StorageController extends Controller
{
    public function store(Request $request)
    {
    $requiredFields = ['name', 'category_id', 'brand_id', 'qty'];
    
    foreach ($requiredFields as $field) {
        if (!$request->has($field)) {
            return response()->json(['success' => false, 'message' => 'Tạo không thành công. Vui lòng kiểm tra lại dữ liệu.'], 400);
        }
    }

    $storage = new Storage();
    $storage->name = $request->input('name');
    $storage->category_id = $request->input('category_id');
    $storage->brand_id = $request->input('brand_id');
    $storage->qty = $request->input('qty');
    $storage->created_at = now();
    $storage->created_by = 1;
    
    $storage->save(); 
    return response()->json(
        ['success' => true, 'message' => 'Thành công', 'data' => $storage],
        201
    );
    }
    public function update(Request $request, $id)
    {
        $requiredFields = ['name', 'category_id', 'brand_id', 'qty'];
    
        foreach ($requiredFields as $field) {
            if (!$request->has($field)) {
                return response()->json(['success' => false, 'message' => 'Dữ liệu không đủ, vui lòng bổ sung thêm'], 400);
            }
        }
    
        $storage = Storage::find($id);
    
        if (!$storage) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy sản phẩm trong kho'], 404);
        }
    
        $storage->name = $request->input('name');
        $storage->category_id = $request->input('category_id');
        $storage->brand_id = $request->input('brand_id');
        $storage->qty = $request->input('qty');
        $storage->updated_at = now();
        $storage->updated_by = 1;
    
        $storage->save();
    
        return response()->json(
            ['success' => true, 'message' => 'Cập nhật thành công', 'data' => $storage],
            200
        );
    }
    
    public function index(){
        $storage = Storage::all();
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $storage],
            200
        );

    }
    public function show($id)
    {
        $storage = Storage::find($id);
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $storage],
            200
        );
    }
    public function destroy($id)
    {
        $storage=Storage::find($id);
        if($storage==null){
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $storage->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $storage],
            200
        );
    }
}
