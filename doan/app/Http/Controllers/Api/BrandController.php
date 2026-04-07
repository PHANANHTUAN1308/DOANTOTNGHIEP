<?php

namespace App\Http\Controllers\Api;

use App\Models\Brand;
use App\Models\Product;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BrandController extends Controller
{
    public function index() {
        $brands = Cache::remember('all_brands', 60, function () {
            return Brand::all();
        });

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $brands
        ], 200);
    }

    public function show($id) {
        $brand = Brand::find($id);

        if (!$brand) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy thương hiệu'], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $brand
        ], 200);
    }

    public function store(Request $request) {
        $requiredFields = ['name', 'description', 'status'];
        foreach ($requiredFields as $field) {
        if (!$request->filled($field)) { // Use filled to check for non-empty values
            return response()->json([
                'success' => false,
                'message' => 'Tạo không thành công vui lòng kiểm tra lại dữ liệu'
            ], 400);}}
        $brand = new Brand();
        $brand->name = $request->input('name'); //form
        $brand->slug = Str::of($request->input('name'))->slug('-');
        $files = $request->file('image');
        if ($files != null) {
            $extension = $files->getClientOriginalExtension();
            if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                $filename = $brand->slug . '.' . $extension;
                $brand->image = $filename;
                $files->move(public_path('images/brand'), $filename);
            }
        }
        $brand->description = $request->input('description'); //form
        $brand->created_at = now();
        $brand->created_by = 1;
        $brand->status = $request->input('status'); //form
        $brand->save(); // Lưu vào CSDL
        Cache::forget('all_brands');
        return response()->json([
            'success' => true,
            'message' => 'Thành công',
            'data' => $brand
        ], 200);
    }


    public function update(Request $request, $id) {
        $brand = Brand::find($id);
        if (!$brand) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy thương hiệu'], 404);
        }
        $brand->name = $request->input('name'); //form
        $brand->slug = Str::of($request->input('name'))->slug('-');
        $files = $request->file('image');
        if ($files != null) {
            $extension = $files->getClientOriginalExtension();
            if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                $filename = $brand->slug . '.' . $extension;
                $brand->image = $filename;
                $files->move(public_path('images/brand'), $filename);
            }
        }
        $brand->description = $request->input('description'); //form
        $brand->updated_at = now();
        $brand->updated_by = 1;
        $brand->status = $request->input('status'); //form
        $brand->save(); // Lưu vào CSDL
        return response()->json([
            'success' => true,
            'message' => 'Thành công',
            'data' => $brand
        ], 200);
    }

    public function brand_limit($limit) {
        $brands = Cache::remember('brands_limited_' . $limit, 60, function () use ($limit) {
            return Brand::where('status', 1)
                ->orderBy('created_at', 'DESC')
                ->limit($limit)
                ->get();
        });

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'brands' => $brands
        ], 200);
    }

    public function destroy($id)
    {
        $brand = Brand::find($id);

        if (!$brand) {
            return response()->json([
                'success' => false,
                'message' => 'Xóa dữ liệu không thành công: Thương hiệu không tồn tại',
                'data' => null
            ], 404);
        }

        // Check if the brand is associated with any products
        $productCount = Product::where('brand_id', $id)->count();
        if ($productCount > 0) {
            return response()->json([
                'success' => false,
                'message' => 'Thương hiệu này đang được sử dụng bởi sản phẩm',
                'data' => null
            ], 400);
        }

        // If there are no associations, proceed with deletion
        $brand->delete();

        return response()->json([
            'success' => true,
            'message' => 'Thành công: Thương hiệu đã được xóa',
            'data' => $brand
        ], 200);
    }
    
}