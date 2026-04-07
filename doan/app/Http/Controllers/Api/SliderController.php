<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use App\Models\Slider;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
class SliderController extends Controller
{
    public function index() {
        $slider = Slider::all();

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $slider
        ], 200);
    }

    public function show($id) {
        $slider = Slider::find($id);

        if (!$slider) {
            return response()->json(['success' => false, 'message' => 'Không tìm thấy thương hiệu'], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Tải dữ liệu thành công',
            'data' => $slider
        ], 200);
    }
    public function slider_list($sort_order){
        $args = [
            ['sort_order','=',$sort_order],
            ['status','=',1]
        ];
        $data = Slider::where($args)->orderBy('sort_order','ASC')->get();
        return response()->json(
            [
                ['success' => true, 'message' => 'Thành công', 'data' => $data],
            200 
            ]
        );
    }
    public function store(Request $request)
    {
   // $requiredFields = ['name', 'image', /*'link',*/ 'position', 'description', 'status'];
   /* foreach ($requiredFields as $field) {
        if (!$request->filled($field)) {
            return response()->json([
                'success' => false,
                'message' => 'Tạo không thành công. Vui lòng kiểm tra lại dữ liệu.'
            ], 400);
        }
    }*/
    $slider = new Slider();
    $slider->name = $request->name; // form
    $slider->slug = Str::of($request->name)->slug('-');
    $files = $request->file('image');
        if ($files != null) {
            $extension = $files->getClientOriginalExtension();
            if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
                $filename = $slider->slug . '.' . $extension;
                $slider->image = $filename;
                $files->move(public_path('images/slider'), $filename);
            }
        }
    $slider->position = $request->position;
    $slider->link = $request->link; // form
    $slider->description = $request->description;
    $slider->created_at = now();
    $slider->created_by = 1;
    $slider->status = $request->status; // form
    $slider->save();
    return response()->json(
        ['success' => true, 'message' => 'Success', 'data' => $slider],
        200
    );
}

public function update(Request $request, $id)
{
    $slider = Slider::find($id);
    if (!$slider) {
        return response()->json(['success' => false, 'message' => 'Slider not found'], 404);
    }

    $slider->name = $request->name;
    $slider->slug = Str::of($slider->name)->slug('-');
    $files = $request->file('image');
    if ($files != null) {
        $extension = $files->getClientOriginalExtension();
        if (in_array($extension, ['jpg', 'png', 'gif', 'webp', 'jpeg'])) {
            $filename = $slider->slug . '.' . $extension;
            // Check if there is an existing image
            if ($slider->image) {
                $oldImagePath = public_path('images/slider/' . $slider->image);
                // Delete the old image if it exists
                if (file_exists($oldImagePath)) {
                    unlink($oldImagePath);
                }
            }
            // Set the new image filename
            $slider->image = $filename;
            // Move the new file to the designated folder
            $files->move(public_path('images/slider'), $filename);
        }
    }
    $slider->position = $request->position;
    $slider->link = $request->link;
    $slider->description = $request->description;
    $slider->updated_at = now();
    $slider->updated_by = 1; // Assuming 1 is the ID of the user making the update
    $slider->status = $request->status;
    $slider->save();

    return response()->json(
        ['success' => true, 'message' => 'Success', 'data' => $slider],
        201
    );
}

    public function destroy($id)
    {
        $slider=Slider::find($id);
        if($slider==null){
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $slider->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $slider],
            200
        );
    }
    public function getslider($type,$limit)
    {
        $slider = Slider::where([['status','=',1],['position','=',$type]]) ->limit($limit) ->get();
        if($slider==null)
        {
            return response()->json(
                [
                    'success' => false,
                    'message' => 'Tải dữ liệu không thành công',
                    'slider' => null
                ],
                404
            );
        }
        return response()->json(
            [
                'success' => true,
                'message' => 'Tải dữ liệu thành công',
                'slider' => $slider
            ],
            200
        );
    }
    
}
