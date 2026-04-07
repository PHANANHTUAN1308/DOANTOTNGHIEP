<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Product;

class CategoryController extends Controller
{
    public function index(){
        $categories = Cache::remember('all_categories', 60, function () {
            return Category::all();
        });

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $categories
        ], 200);

    }
    public function show($id)
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy danh mục'], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $category
        ], 200);
    }
    public function store(Request $request)
    {
        $requiredFields = ['name', 'parent_id', 'status'];
        foreach ($requiredFields as $field) {
            if (!$request->filled($field)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tạo không thành công vui lòng kiểm tra lại dữ liệu'
                ], 400);
            }
        }    
    $category = new Category();
    $category->name = $request->name;
    $category->slug = Str::of($request->name)->slug('-');
    $category->parent_id = $request->parent_id;
    $category->description = $request->description;
    $category->created_at = now();
    $category->created_by = 1;
    $category->status = $request->status;
    $category->save();
    Cache::forget('all_categories');
    return response()->json([
        'success' => true,
        'message' => 'Thành công',
        'data' => $category
    ], 200);
    }


    public function category_home($limit)
    {
        $categorys = Category::where('status', 1)
            ->orderBy('created_at', 'DESC')
            ->limit($limit)
            ->get();
        return response()->json(
            [
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'categorys' => $categorys
            ],
            200
        );
    }
    public function update(Request $request, $id)
    {
        $request->validate([
            'name' => 'required',
            'description' => 'required',
            'parent_id' => 'nullable|integer',
            'status' => 'required|integer'
        ]);
        $category = Category::find($id);
        $category->name = $request->name; //form
        $category->slug = Str::of($request->name)->slug('-');
        $category->parent_id = $request->parent_id;
        $category->description = $request->description;
        $category->updated_at = date('Y-m-d H:i:s');
        $category->updated_by = 1;
        $category->status = $request->status; //form
        $category->save(); //Luuu vao CSDL
        Cache::forget('all_categories');
        Cache::forget('category_' . $id);

        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $category],
            200
        );
    }
    public function category_list( $parent_id = 0, $status = 1)
    {
        $args = [

            ['parent_id', '=', $parent_id],
            ['status', '=', $status]
        ];
        $data = Category::where($args)->orderBy('sort_order', 'ASC')->get();
        return response()->json($data, 200);
    }
    public function destroy($id)
{
    $category = Category::find($id);

    if ($category == null) {
        return response()->json(
            ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
            404
        );
    }
    $productCount = Product::where('categoryid', $id)->count();
    if ($productCount > 0) {
        return response()->json(
            ['success' => false, 'message' => 'Danh mục này đang được sử dụng bởi sản phẩm', 'data' => null],
            400
        );
    }
    $subcategoryCount = Category::where('parent_id', $id)->count();
    if ($subcategoryCount > 0) {
        return response()->json(
            ['success' => false, 'message' => 'Danh mục này đang được sử dụng bởi danh mục con', 'data' => null],
            400
        );
    }
    $category->delete();
    Cache::forget('all_categories');
    Cache::forget('category' . $id);

    return response()->json(
        ['success' => true, 'message' => 'Thành công', 'data' => $category],
        200
    );
    }
    public function category_all($limit, $page = 1)
{
    try {
        $offset = ($page - 1) * $limit;
        $minutes = 60;
        $cacheKey = 'categories_all_' . $limit . '_page_' . $page;
        $categories = Cache::remember($cacheKey, $minutes, function () use ($limit, $offset) {
            return Category::where('status', 1)
                ->orderBy('created_at', 'DESC')
                ->offset($offset)
                ->limit($limit)
                ->get();
        });

        $totalCategories = Cache::remember('total_categories_count', $minutes, function () {
            return Category::where('status', 1)->count();
        });

        if ($categories->isEmpty()) {
            return response()->json([
                'success' => true,
                'message' => 'Không tìm thấy danh mục để hiển thị',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu danh mục thành công',
            'categories' => $categories,
            'totalCategories' => $totalCategories
        ], 200);
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Tải dữ liệu danh mục thất bại',
            'error' => $e->getMessage(),
        ], 500);
    }
}
}
