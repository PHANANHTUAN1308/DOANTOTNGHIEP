<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Menu;

class MenuController extends Controller
{
    public function index(){
        try {
            $minutes = 60;
    
            $menus = Cache::remember('all_menus', $minutes, function () {
                return Menu::all();
            });
    
            if ($menus->isEmpty()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Không tìm thấy dữ liệu',
                ], 404);
            }
    
            return response()->json([
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'data' => $menus
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Tải dữ liệu thất bại',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
    
    public function menu_list($type, $table_id = 0, $status = 1)
    {
        $args = [
            ['type', '=', $type],
            ['table_id', '=', $table_id],
            ['status', '=', $status]
        ];
        $data = Menu::where($args)->orderBy('created_by', 'ASC')->get();
        return response()->json($data, 200);
    }

    public function show($id)
    {
        $menu = Menu::find($id);
        if (!$menu) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy menu'], 404);
        }
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $menu],
            200
        );
    }

    public function store(Request $request)
    {
        $requiredFields = ['name', 'table_id', 'parent_id', 'link', 'content', 'status'];
        foreach ($requiredFields as $field) {
        if (!$request->filled($field)) {
            return response()->json([
                'success' => false,
                'message' => 'Tạo không thành công vui lòng kiểm tra lại dữ liệu'
            ], 400);
        }
        }
        $menu = new Menu();
        $menu->name = $request->input('name'); //form
        $menu->table_id = $request->input('table_id'); //form
        $menu->parent_id = $request->input('parent_id'); //form
        $menu->link = $request->input('link'); //form
        $menu->content = $request->input('content'); //form
        $menu->created_at = now();
        $menu->created_by = 1;
        $menu->status = $request->input('status'); //form
        $menu->save(); //Luuu vao CSDL
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $menu],
            200
        );
    }


    public function update(Request $request, $id)
    {
        $menu = Menu::find($id);
        if (!$menu) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy menu'], 404);
        }
        $menu->name = $request->input('name'); //form
        $menu->table_id = $request->input('table_id'); //form
        $menu->parent_id = $request->input('parent_id'); //form
        $menu->link = $request->input('link'); //form
        $menu->content = $request->input('content'); //form
        $menu->updated_at = now();
        $menu->updated_by = 1;
        $menu->status = $request->input('status'); //form
        $menu->save(); //Lưu vào CSDL
        Cache::forget('menu_' . $id);
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $menu],
            200
        );
    }


    public function destroy($id)
    {
        $menu = Menu::find($id);
        if (!$menu) {
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $menu->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $menu],
            200
        );
    }
    public function menu_all($limit, $page = 1)
    {
        try {
            $minutes = 60;
            $offset = ($page - 1) * $limit;
            $cacheKey = 'menus_page_' . $page;
            $menus = Cache::remember($cacheKey, $minutes, function () use ($limit, $offset) {
                return Menu::where('status', 1)
                    ->orderBy('created_at', 'DESC')
                    ->offset($offset)
                    ->limit($limit)
                    ->get();
            });
            $totalMenus = Menu::where('status', 1)->count();
            if ($menus->isEmpty()) {
                return response()->json([
                    'success' => true,
                    'message' => 'Không có trang điều hướng để hiển thị',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'message' => 'Tải dữ liệu trang điều hướng thành công',
                'menus' => $menus,
                'totalMenus' => $totalMenus
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Tải dữ liệu trang điều hướng thất bại',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}

