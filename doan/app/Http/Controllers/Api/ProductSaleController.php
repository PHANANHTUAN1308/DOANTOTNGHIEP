<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProductSale;
use App\Models\Product;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ProductSaleController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:1000',
            'product_id' => 'required|integer',
            'discount' => 'nullable|integer|min:0|max:100',
            'status' => 'nullable|integer|in:0,1'
        ]);
        $product = Product::findOrFail($validated['product_id']);
        $original_price = $product->price;
        $discount_percentage = $validated['discount'] ?? 0;
        $price_sale = $original_price - ($original_price * ($discount_percentage / 100));
        $productsale = ProductSale::create([
            'name' => $validated['name'],
            'product_id' => $validated['product_id'],
            'price_sale' => $price_sale,
            'discount' => $discount_percentage,
            'status' => $validated['status'] ?? 1
        ]);
        $product->status = 0; 
        $product->sale = 1; 
        $product->save();
        return response()->json([
            'success' => true,
            'data' => $productsale
        ], 201);
    }

    // ProductSaleController.php
public function destroy($id)
{
    $sales = ProductSale::find($id);
    if ($sales) {
        $sales->status = 0;
            $sales->save();

            $product = Product::find($sales->product_id);
            if ($product) {
                $product->status = 1;
                $product->sale = 0;
                $product->save();
            }
        $sales->delete();
        return response()->json(
            ['success' => true, 'message' => 'Deleted successfully', 'data' => ['id' => $id]],
            201
        );
    } else {
        return response()->json(
            ['success' => false, 'message' => 'Sales not found'],
            404
        );
    }
}

    public function stopSale($id)
    {
        $sales = ProductSale::find($id);
        if ($sales) {
            $sales->status = 0;
            $sales->save();

            $product = Product::find($sales->product_id);
            if ($product) {
                $product->status = 1;
                $product->sale = 0;
                $product->save();
            }

            return response()->json([
                'success' => true,
                'message' => 'Sale stopped successfully',
                'data' => $sales
            ], 200);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'ProductSale not found'
            ], 404);
        }
    }

    public function index()
    {
        $productSales = ProductSale::with('product')->get();
        return response()->json([
            'success' => true,
            'data' => $productSales
        ], 200);
    }
    public function getLimit($limit)
    {
        $productSales = ProductSale::with('product')->limit($limit)->get();
        return response()->json([
            'success' => true,
            'data' => $productSales
        ], 200);
    }

    public function update(Request $request, $id)
{
    $validated = $request->validate([
        'name' => 'required|string|max:1000',
        'product_id' => 'required|integer',
        'discount' => 'nullable|integer|min:0|max:100',
        'status' => 'nullable|integer|in:0,1'
    ]);

    $productsale = ProductSale::findOrFail($id);

    $product = Product::findOrFail($validated['product_id']);
    $original_price = $product->price;
    $discount_percentage = $validated['discount'] ?? 0;
    $price_sale = $original_price - ($original_price * ($discount_percentage / 100));

    $productsale->update([
        'name' => $validated['name'],
        'product_id' => $validated['product_id'],
        'price_sale' => $price_sale,
        'discount' => $discount_percentage,
        'status' => $validated['status'] ?? 1
    ]);

    if ($validated['status'] == 0) {
        $product->status = 1;
        $product->sale = 0;
    } else {
        $product->status = 0;
        $product->sale = 1;
    }

    $productsale->save();
    $product->save();

    return response()->json([
        'success' => true,
        'data' => $productsale
    ], 200);
}
}
