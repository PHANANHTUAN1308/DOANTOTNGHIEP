<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use App\Models\Users;
use App\Models\EmailVerification;
use App\Mail\VerificationEmail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        // Validate the request input
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'required|string|max:20',
            'username' => 'required|string|max:255|unique:users',
            'password' => 'required|string|min:8',
            'address' => 'required|string|max:255',
            'roles'=> 'required|integer',
            'birthday' => 'required|date',
            'status' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        // Create a temporary user object
        $tempUser = [
            'name' => $request->name,
            'email' => $request->email,
            'phone' => $request->phone,
            'avatar' => $request->avatar,
            'username' => $request->username,
            'password' => Hash::make($request->password),
            'address' => $request->address,
            'roles'=> $request->roles,
            'birthday' => $request->birthday,
            'status' => $request->status,
        ];

        $verificationCode = Str::random(32);

        // Create email verification record
        EmailVerification::create([
            'email' => $request->email,
            'verification_code' => $verificationCode,
            'expires_at' => Carbon::now()->addMinutes(15)
        ]);

        // Send verification email
        Mail::to($request->email)->send(new VerificationEmail($tempUser, $verificationCode));

        // Associate temp user with email verification
        session(['tempUser' => $tempUser]);

        return response()->json(['message' => 'Verification email sent'], 200);
    }

    public function verifyEmail(Request $request, $code)
    {
        $verification = EmailVerification::where('verification_code', $code)->first();
        if (!$verification || Carbon::now()->greaterThan($verification->expires_at)) {
            return response()->json(['message' => 'Verification failed!'], 400);
        }
        $tempUser = session('tempUser');
        if (is_null($tempUser)) {
            return response()->json(['message' => 'Verification failed! No temporary user data found.'], 400);
        }
        $user = Users::create($tempUser);
        $token = $user->createToken('authToken')->plainTextToken;
        session()->forget(['tempUser']);
        $verification->delete();

        return redirect('http://localhost:3000/')->with('token', $token);
    }

    public function login(Request $request)
{
    $validator = Validator::make($request->all(), [
        'username' => 'required|string',
        'password' => 'required',
    ]);

    if ($validator->fails()) {
        return response()->json($validator->errors(), 400);
    }
    $user = Users::where('username', $request->username)->first();
    if (!$user || !Hash::check($request->password, $user->password)) {
        return response()->json(['message' => 'Invalid username or password'], 401);
    }
    $token = $user->createToken('authToken', expiresAt:now()->addDay())->plainTextToken;
    return response()->json(['token' => $token], 200);
}
    public function logout(Request $request)
    {
        $user = Auth::user();
        $user->tokens()->delete();

        return response()->json(['message' => 'Logged out'], 200);
    }

    public function getprofile(Request $request)
    {
        try{
            $user = $request->user();
            if (!$user) {
                return response()->json(['status' => 'false', 'message' => 'User not found', 'data' => []], 404);
            }
            return response()->json(['status'=>'true','message'=>'Đã tìm thấy user', 'data'=>[
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'avatar' => $user->avatar,
                'address' => $user->address,
                'birthday' => $user->birthday,
            ]]);
        } catch (\Exception $e){
            return response()->json(['status'=>'false','message'=>$e->getMessage(), 'data'=>[]],500);
        }
    }
    public function index(){
        $users = Users::all();
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $users],
            200
        );

    }
    public function show($id)
    {
        $user = Users::find($id);
        return response()->json(
            ['success' => true, 'message' => 'Tải dữ liệu thành công', 'data' => $user],
            200
        );
    }
    public function update(Request $request, $id)
{
    // Tìm người dùng bằng ID
    $user = Users::find($id);
    
    if (!$user) {
        return response()->json(['success' => false, 'message' => 'Người dùng không tồn tại'], 404);
    }
    $validator = Validator::make($request->all(), [
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
        'phone' => 'required|string|max:20',
        'password' => 'required|string|min:8',
        'address' => 'required|string|max:255',
        'roles'=> 'required|integer',
        'birthday' => 'required|date',
        'status' => 'required|integer',
    ]);
    
    if ($validator->fails()) {
        return response()->json($validator->errors(), 400);
    }
    $user->fill($request->only(['name', 'email', 'phone', 'address', 'roles', 'birthday', 'status']));
    if ($request->filled('password')) {
        $user->password = Hash::make($request->password);
    }
    
    $user->save();

    return response()->json(['success' => true, 'message' => ' Cập nhật thông tin thành công', 'data' => $user], 200);
    }


    public function destroy($id)
    {
        $user=Users::find($id);
        if($user==null){
            return response()->json(
                ['success' => false, 'message' => 'Xóa dữ liệu không thành công', 'data' => null],
                404
            );
        }
        $user->delete();
        return response()->json(
            ['success' => true, 'message' => 'Thành công', 'data' => $user],
            200
        );
    }
}
