<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\Category;
use App\Models\ImageProduct;
use App\Models\Orderdetail;
use Illuminate\Support\Str;
use Carbon\Carbon;
use DB;

class ProductController extends Controller
{
    public function product_home($limit, $category_id = 0)
    {
        $listid = array();
        array_push($listid, $category_id + 0);
        $args_cat1 = [
            ['parent_id', '=', $category_id + 0],
            ['status', '=', 1]
        ];
        $list_category1 = Category::where($args_cat1)->get();
        if (count($list_category1) > 0) {
            foreach ($list_category1 as $row1) {
                array_push($listid, $row1->id);
                $args_cat2 = [
                    ['parent_id', '=', $row1->id],
                    ['status', '=', 1]
                ];
                $list_category2 = Category::where($args_cat2)->get();
                if (count($list_category2) > 0) {
                    foreach ($list_category2 as $row2) {
                        array_push($listid, $row2->id);
                    }
                }
            }
        }
        $products = Product::where('status', '=', 1)
            ->whereIn('category_id', $listid)
            ->orderBy('created_at', 'DESC')->limit($limit)->get();
        return response()->json(
            [
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'products' => $products
            ],
            200
        );
    }
    public function product_all($limit, $page = 1)
{
    try {
        $minutes = 60;
        $offset = ($page - 1) * $limit;
        $cacheKey = 'products_page_' . $page;
        $products = Cache::remember($cacheKey, $minutes, function () use ($limit, $offset) {
            return Product::where('status', 1)
                ->orderBy('created_at', 'DESC')
                ->offset($offset)
                ->limit($limit)
                ->get();
        });

        $totalProducts = Product::where('status', 1)->count();

        if ($products->isEmpty()) {
            return response()->json([
                'success' => true,
                'message' => 'Không tìm thấy sản phẩm để hiển thị',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu sản phẩm thành công',
            'products' => $products,
            'totalProducts' => $totalProducts
        ], 200);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Tải dữ liệu sản phẩm thất bại',
            'error' => $e->getMessage(),
        ], 500);
    }
}

    public function product_sale($limit, $page = 1)
    {
        $offset = ($page - 1) * $limit;
        $products = Product::where([['sale','=',1],['status','=',1]])
            ->orderBy('created_at', 'DESC')
            ->offset($offset)
            ->limit($limit)
            ->get();
        return response()->json(
            [
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'products' => $products
            ],
            200
        );

    }
    
    public function product_detail($slug)
{
    $product = Product::where([['slug', '=', $slug], ['status', '=', 1]])->first();

    if ($product == null) {
        return response()->json(
            ['success' => false, 'message' => 'Tải dữ liệu không thành công', 'product' => null],
            404
        );
    }
    $images = ImageProduct::where('product_id', $product->id)->get();

    $productWithImages = $product;
    $productWithImages->images = $images;

    return response()->json(
        ['success' => true, 'message' => 'Tải dữ liệu thành công', 'product' => $productWithImages],
        200
    );
}

public function product_detail_plus($slug, $category_id)
{
    $product = Product::where([['slug','=',$slug],['category_id','=',$category_id]])->with('images')->first();
    $products = Product::where([['category_id','=',$category_id],['status','=',1]])->whereNotIn('id',[$product->id])->get();
    if($product==null)
    {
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
            'product' => $product,
            'products' => $products
        ],
        200
    );
}

    public function product_category_id($category_id)
    {
        $product = Product::where([['category_id','=',$category_id],['status','=',1]])->get();
        if($product==null)
        {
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
                'product' => $product
            ],
            200
        );
    }

    public function index(){
        $product = Product::all(); 
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $product],
            200
        );

    }
    public function show($id)
    {
        $product = Product::with('images')->find($id);

    if (!$product) {
        return response()->json(
            ['success' => false, 'message' => 'Product not found'],
            404
        );
    }
    

    // Prepare the response with product details and images
    return response()->json(
        ['success' => true, 'message' => 'Product data loaded successfully', 'data' => $product],
        200
    );
    }
    public function store(Request $request)
    {
        $requiredFields = ['name', 'sale','category_id', 'brand_id','qty', 'metakey', 'detail', 'description', 'metadesc', 'price','status'];
        foreach ($requiredFields as $field) {
            if (!$request->filled($field)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tạo không thành công vui lòng kiểm tra lại dữ liệu'
                ], 400);
            }
        }
        $productId = $request->input('product_id');
        $qty = $request->input('qty');
       /* $currentQtyInStorage = Storage::where('product_id', $productId)->value('qty');
    
        if ($currentQtyInStorage === null) {
            return response()->json([
                'success' => false,
                'message' => 'Sản phẩm không có sẵn trong kho'
            ], 400);
        }
        if ($qty > $currentQtyInStorage) {
            return response()->json([
                'success' => false,
                'message' => 'Số lượng sản phẩm trong kho không đủ'
            ], 400);
        }*/
        $product = new Product();
        $product->name = $request->input('name');
        $product->slug = Str::of($request->input('name'))->slug('-');
        $product->sale = $request->input('sale');
        $product->category_id = $request->input('category_id');
        $product->brand_id = $request->input('brand_id');
        $product->metakey = $request->input('metakey');
        $product->detail = $request->input('detail');
        $product->description = $request->input('description');
        $product->metadesc = $request->input('metadesc');
        $product->price = $request->input('price');
        $product->qty = $request->input('qty');
        $product->created_at = now();
        $product->created_by = 1; // Adjust accordingly
        $product->status = $request->input('status');
        
        $product->save(); 
        $firstImageName = '';
        if ($request->hasFile('images')) {
            $images = $request->file('images');
            $i = 1;
            foreach ($images as $image) {
                $extension = $image->getClientOriginalExtension();
                if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                    $imageName = $product->slug . '_' . $i . '.' . $extension;
                    $image->move(public_path('images/product'), $imageName);
                    $imageProduct = new ImageProduct();
                    $imageProduct->product_id = $product->id;
                    $imageProduct->image = $imageName;
                    $imageProduct->save();
                    if ($i === 1) {
                        $firstImageName = $imageName;
                    }
                    $i++;
                }
            }
            if ($firstImageName) {
                $product->image = $firstImageName;
                $product->save();
            }
        }
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $product],
            200
        );
    }
    
        
    public function update(Request $request, $id)
    {
        $product = Product::find($id);
        if (!$product) {
            return response()->json(
    ['success' => false, 'message' => 'Không tìm thấy sản phẩm'],
                404
            );
        }
        $product->name = $request->input('name');
        $product->slug = Str::of($request->input('name'))->slug('-');
        $product->sale = $request->input('sale');
        $product->category_id = $request->input('category_id');
        $product->brand_id = $request->input('brand_id');
        $product->metakey = $request->input('metakey');
        $product->detail = $request->input('detail');
        $product->description = $request->input('description');
        $product->metadesc = $request->input('metadesc');
        $product->price = $request->input('price');
        $product->qty = $request->input('qty');
        $product->created_at = now();
        $product->created_by = 1; // Adjust accordingly
        $product->status = $request->input('status');
        $product->save(); 
        $firstImageName = '';
        if ($request->hasFile('images')) {
            $images = $request->file('images');
            $i = 1;
            foreach ($images as $image) {
                $extension = $image->getClientOriginalExtension();
                if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                    $imageName = $product->slug . '_' . $i . '.' . $extension;
                    $image->move(public_path('images/product'), $imageName);
                    $imageProduct = new ImageProduct();
                    $imageProduct->product_id = $product->id;
                    $imageProduct->image = $imageName;
                    $imageProduct->save();
                    if ($i === 1) {
                        $firstImageName = $imageName;
                    }
                    $i++;
                }
            }
            if ($firstImageName) {
                $product->image = $firstImageName;
                $product->save();
            }
        }
        
    
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $product],
            201
        );
    }

    


    public function product_addcart($id) 
    {
        $product = Product::findOrFail($id);
        $cart = session() -> get('cart',[]);
        if (isset ($cart[$id])) {
            $cart[$id]['quantity']++;
        } else {
            $cart[$id] = [
                "name" => $product->name,
                "image" => $product->image,
                "price" => $product->price,
                "quantity"=> 1
            ];
        }
        session()->put('cart',$cart);
        return redirect()->back()->with('success','Thêm sản phẩm thành công!');
    }
    
    public function product_category($category_id, $limit, $page = 1)
    {
        $listid = array();
        array_push($listid, $category_id + 0);
        $args_cat1 = [
            ['parent_id', '=', $category_id + 0],
            ['status', '=', 1]
        ];
        $list_category1 = Category::where($args_cat1)->get();
        if (count($list_category1) > 0) {
            foreach ($list_category1 as $row1) {
                array_push($listid, $row1->id);
                $args_cat2 = [
                    ['parent_id', '=', $row1->id],
                    ['status', '=', 1]
                ];
                $list_category2 = Category::where($args_cat2)->get();
                if (count($list_category2) > 0) {
                    foreach ($list_category2 as $row2) {
                        array_push($listid, $row2->id);
                    }
                }
            }
        }
        $offset = ($page - 1) * $limit;
        $products = Product::where('status', 1)
            ->whereIn('category_id', $listid)
            ->orderBy('created_at', 'DESC')
            ->offset($offset)
            ->limit($limit)
            ->get();
        return response()->json(
            [
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'products' => $products
            ],
            200
        );
    }
    public function product_brand($brand_id,$limit)
    {
        $product = Product::where([['brand_id','=',$brand_id],['status','=',1]]) ->limit($limit) ->get();
        if($product==null)
        {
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
                'product' => $product
            ],
            200
        );
    }
    public function destroy($id)
    {
        $product=Product::find($id);
        if($product==null){
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $product->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $product],
            200
        );
    }
    public function getTopSelling($limit)
    {
        $sixMonthsAgo = Carbon::now()->subMonths(6);

        $topSellingProducts = Orderdetail::whereHas('order', function($query) use ($sixMonthsAgo) {
            $query->where('created_at', '>=', $sixMonthsAgo);
        })
        ->select('product_id', DB::raw('SUM(qty) as total_qty'))
        ->groupBy('product_id')
        ->orderBy('total_qty', 'desc')
        ->with('product')
        ->take(16)
        ->limit($limit)
        ->get();

        return response()->json(['success' => true, 'message' => 'Thành công', 'data' => $topSellingProducts], 200);
    }
}

