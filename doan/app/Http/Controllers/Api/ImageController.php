<?php

namespace App\Http\Controllers\Api;

use App\Models\ImageProduct;
use App\Models\Product;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ImageController extends Controller
{
    
    public function updateProductImages(Request $request, $product_id)
    {
    $product = Product::find($product_id);
    if (!$product) {
        return response()->json(
            ['success' => false, 'message' => 'Không tìm thấy sản phẩm'],
            404
        );
    }
    $images = $request->file('images');
    foreach ($images as $key => $image) {
        $imageName = $product->slug . '_' . ($key + 1) . '.' . $image->getClientOriginalExtension();
        $image->move(public_path('images/product'), $imageName);
        
        $imageProduct = ImageProduct::firstOrNew(['product_id' => $product_id, 'image' => $imageName]);
        $imageProduct->save();
    }
    
    return response()->json(
        ['success' => true, 'message' => 'Ảnh sản phẩm đã được cập nhật'],
        200
    );
}  


}