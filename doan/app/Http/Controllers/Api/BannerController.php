<?php

namespace App\Http\Controllers\Api;

use App\Models\Banner;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BannerController extends Controller
{
    public function index()
    {
        $banners = Cache::remember('all_banners', 60, function () {
            return Banner::all();
        });
    
        return response()->json([
            'success' => true,
            'message' => 'Dữ liệu banner được tải thành công',
            'data' => $banners
        ], 200);
    }

    public function show($id) {
        $banners = Banner::find($id);

        if (!$banners) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy thương hiệu'], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $banners
        ], 200);
    }

    public function store(Request $request) {
        $requiredFields = ['name', 'title', 'link', 'content', 'status'];
        foreach ($requiredFields as $field) {
            if (!$request->filled($field)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Tạo không thành công vui lòng kiểm tra lại dữ liệu'
                ], 400);
            }
        }
    
        $banners = new Banner();
        $banners->name = $request->input('name');
        $banners->title = $request->input('title');
        $banners->link = $request->input('link');
        $banners->slug = Str::of($request->input('name'))->slug('-');
    
        $files = $request->file('image');
        if ($files != null) {
            $extension = $files->getClientOriginalExtension();
            if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                $filename = $banners->slug . '.' . $extension;
                $banners->image = $filename;
                $files->move(public_path('images/banners'), $filename);
            }
        }
    
        $banners->content = $request->input('content'); //form
        $banners->created_at = now();
        $banners->created_by = 1;
        $banners->status = $request->input('status'); //form
        $banners->save(); // Save to the database
        Cache::forget('all_bannerss');
    
        return response()->json([
            'success' => true,
            'message' => 'Thành công',
            'data' => $banners
        ], 200);
    }
    public function update(Request $request, $id) {
        $banners = Banner::find($id);
        if (!$banners) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy thương hiệu'], 404);
        }
        $banners->name = $request->input('name'); //form
        $banners->title = $request->input('title');
        $banners->slug = Str::of($request->input('name'))->slug('-');
        $files = $request->file('image');
        if ($files != null) {
            $extension = $files->getClientOriginalExtension();
            if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                $filename = $banners->slug . '.' . $extension;
                $banners->image = $filename;
                $files->move(public_path('images/banners'), $filename);
            }
        }
        $banners->description = $request->input('description'); //form
        $banners->updated_at = now();
        $banners->updated_by = 1;
        $banners->status = $request->input('status'); //form
        $banners->save(); // Lưu vào CSDL
        Cache::forget('all_bannerss');
        Cache::forget('banners_' . $id);
        return response()->json([
            'success' => true,
            'message' => 'Thành công',
            'data' => $banners
        ], 200);
    }

    public function banners_limit($limit) {
        $bannerss = Cache::remember('bannerss_limited_' . $limit, 60, function () use ($limit) {
            return Banner::where('status', 1)
                ->orderBy('created_at', 'DESC')
                ->limit($limit)
                ->get();
        });

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'bannerss' => $bannerss
        ], 200);
    }

    public function destroy($id) {
        $banners = Banner::find($id);
        if (!$banners) {
            return response()->json([
                'success' => false,
                'message' => 'Xóa dữ liệu không thành công',
                'data' => null
            ], 404);
        }
        $banners->delete();
        Cache::forget('all_bannerss');
        Cache::forget('banners_' . $id);
        return response()->json([
            'success' => true,
            'message' => 'Thành công',
            'data' => $banners
        ], 200);
    }

   

}