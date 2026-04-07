<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Auth\Middleware\EnsureEmailIsVerifie;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\MenuController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\TopicController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\SliderController;
use App\Http\Controllers\Api\OrderdetailController;
use App\Http\Controllers\Api\ProductsaleController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OnlinecheckoutController;
use App\Http\Controllers\Api\StorageController;
use App\Http\Controllers\Api\BannerController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::get('csrf-cookie', function (Request $request) {
    return response()->json(['status' => 'csrf cookie set']);
});
Route::get('verify-email/{code}', [AuthController::class, 'verifyEmail'])->name('verification.verify');
Route::middleware('auth:sanctum')->group(function() {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('get_profile', [AuthController::class, 'getProfile']);
    Route::post('brand/update/{id}', [BrandController::class, 'update']);
    Route::post('brand/store', [BrandController::class, 'store']);
    Route::delete('brand/destroy/{id}', [BrandController::class, 'destroy']);
    Route::post('category/update/{id}', [CategoryController::class, 'update']);
    Route::post('category/store', [CategoryController::class, 'store']);
    Route::delete('category/destroy/{id}', [CategoryController::class, 'destroy']);
    Route::delete('user/destroy/{id}', [UserController::class, 'destroy']);
    Route::post('menu/update/{id}', [MenuController::class, 'update']);
    Route::post('menu/store', [MenuController::class, 'store']);
    Route::delete('menu/destroy/{id}', [MenuController::class, 'destroy']);
    Route::post('contact/update/{id}', [ContactController::class, 'update']);
    Route::delete('contact/destroy/{id}', [ContactController::class, 'destroy']);
    Route::post('order/update/{id}', [OrderController::class, 'update']);
    Route::delete('order/destroy/{id}', [OrderController::class, 'destroy']);
    Route::post('product/store', [ProductController::class, 'store']);
    Route::post('product/update/{id}', [ProductController::class, 'update']);
    Route::delete('product/destroy/{id}', [ProductController::class, 'destroy']);
    Route::post('topic/update/{id}', [TopicController::class, 'update']);
    Route::post('topic/store', [TopicController::class, 'store']);
    Route::delete('topic/destroy/{id}', [TopicController::class, 'destroy']);
    Route::post('post/update/{id}', [PostController::class, 'update']);
    Route::post('post/store', [PostController::class, 'store']);
    Route::delete('post/destroy/{id}', [PostController::class, 'destroy']);
    Route::post('slider/store', [SliderController::class, 'store']);
    Route::post('slider/update/{id}', [SliderController::class, 'update']);
    Route::delete('slider/destroy/{id}', [SliderController::class, 'destroy']);
    Route::post('contact/toggle-status/{id}', [ContactController::class, 'toggleStatus']);
    Route::post('orderdetail/update/{id}', [OrderdetailController::class, 'update']);
    Route::post('banner/update/{id}', [BannerController::class, 'update']);
    Route::post('banner/store', [BannerController::class, 'store']);
    Route::delete('banner/destroy/{id}', [BannerController::class, 'destroy']);
    Route::delete('users/destroy/{id}', [UserController::class, 'destroy']);
    Route::post('storage/update/{id}', [StorageController::class, 'update']);
    Route::post('storage/store', [StorageController::class, 'store']);
    Route::delete('storage/destroy/{id}', [StorageController::class, 'destroy']);
    /*--Sale--*/
    Route::post('product-sales/store', [ProductSaleController::class, 'store']); 
    Route::post('product-sales/update/{id}', [ProductSaleController::class, 'update']);  
    Route::delete('product-sales/destroy/{id}', [ProductSaleController::class, 'destroy']);
    Route::post('product-sales/stopsale/{id}', [ProductSaleController::class, 'stopSale']);
});
Route::get('brand/show/{id}', [BrandController::class, 'show']);
Route::get('brand_limit/{limit}', [BrandController::class, 'brand_limit']);
Route::get('brand_all/{limit}/{page?}', [BrandController::class, 'brand_all']);
Route::get('brand/index', [BrandController::class, 'index']);
/*--Category--*/
Route::get('category/index', [CategoryController::class, 'index']);
Route::get('category/show/{id}', [CategoryController::class, 'show']);
Route::get('category_home/{limit}', [CategoryController::class, 'category_home']);
Route::get('category/category_list/{parent_id?}/{status?}', [CategoryController::class, 'category_list']);
Route::get('category_all/{limit}/{page?}', [CategoryController::class, 'category_all']);
/*--User--*/
Route::get('user/index', [UserController::class, 'index']);
Route::post('user/login', [UserController::class, 'login']);
Route::get('user/show/{id}', [UserController::class, 'show']);
Route::get('user_profile/{id}', [UserController::class, 'user_profile']);
Route::get('user/user_list/{parent_id?}/{status?}', [UserController::class, 'user_list']);
Route::get('user_all/{limit}/{page?}', [UserController::class, 'user_all']);
Route::post('user/store', [UserController::class, 'store']);
Route::post('user/update/{id}', [UserController::class, 'update']);
/*--Contact--*/
Route::get('contact/index', [ContactController::class, 'index']);
Route::get('contact/show/{id}', [ContactController::class, 'show']);
Route::post('contact/store', [ContactController::class, 'store']);
/*--Menu--*/
Route::get('menu/index', [MenuController::class, 'index']);
Route::get('menu_list/{position}/{parent_id}', [MenuController::class, 'menu_list']);
Route::get('menu/show/{id}', [MenuController::class, 'show']);
Route::get('menu_all/{limit}/{page?}', [MenuController::class, 'menu_all']);
/*--Order--*/
Route::get('order/index', [OrderController::class, 'index']);
Route::get('order/show/{id}', [OrderController::class, 'show']);
Route::post('order/store', [OrderController::class, 'store']);
Route::get('order/show_order/{user_id}', [OrderController::class, 'show_order']);
Route::get('order_all/{limit}/{page?}', [OrderController::class, 'order_all']);
Route::get('order/get_user_id/{id}', [OrderController::class,'get_user_id']);
Route::post('online-checkout', [OnlinecheckoutController::class, 'online_checkout']);
/*--Slider--*/
Route::get('slider/index', [SliderController::class, 'index']);
Route::get('slider/show/{id}', [SliderController::class, 'show']);
Route::get('slider/getslider/{type}/{limit}', [SliderController::class, 'getslider']);

/*--Orderdetail--*/
Route::get('orderdetail/index', [OrderdetailController::class, 'index']);
Route::get('orderdetail/show/{id}', [OrderdetailController::class, 'show']);
Route::post('orderdetail/store', [OrderdetailController::class, 'store']);
/*--Product--*/
Route::get('product/index', [ProductController::class, 'index']);
Route::get('product/show/{id}', [ProductController::class, 'show']);
Route::get('product_home/{limit}/{category_id?}', [ProductController::class, 'product_home']);
Route::get('product_all/{limit}/{page?}', [ProductController::class, 'product_all']);
Route::get('product_sale/{limit}/{page?}', [ProductController::class, 'product_sale']);
Route::get('product_category/{category_id}/{limit}/{page?}', [ProductController::class, 'product_category']);
Route::get('product_brand/{brand_id}/{limit}/{page?}', [ProductController::class, 'product_brand']);
Route::get('product_detail/{slug}', [ProductController::class, 'product_detail']);
Route::get('product_detail_plus/{slug}/{category_id}', [ProductController::class, 'product_detail_plus']);
Route::get('product_category_id/{category_id}', [ProductController::class, 'product_category_id']);
Route::get('product_addcart/{id}', [ProductController::class, 'product_addcart']);
Route::get('product/top-selling/{limit}', [ProductController::class, 'getTopSelling']);
/*--Topic--*/
Route::get('topic/index', [TopicController::class, 'index']);
Route::get('topic/show/{id}', [TopicController::class, 'show']);
Route::get('topic_detail/{slug}', [TopicController::class, 'topic_detail']);
Route::get('topiclimit/{limit}', [TopicController::class, 'topiclimit']);

/*--Post--*/
Route::get('post/index', [PostController::class, 'index']);
Route::get('post/show/{id}', [PostController::class, 'show']);

/*--Cart--*/
Route::get('cart/index', [CartController::class, 'index']);
Route::get('cart/show/{id}', [CartController::class, 'show']);
Route::post('cart/update/{id}', [CartController::class, 'update']);
Route::post('cart/store', [CartController::class, 'store']);
Route::delete('cart/destroy/{id}', [CartController::class, 'destroy']);
/*--IMG--*/
/*--OnlineCheckOut--*/

/*--Banner--*/
Route::get('banner/index', [BannerController::class, 'index']);
Route::get('banner/show/{id}', [BannerController::class, 'show']);

Route::post('users/update/{id}', [UserController::class, 'update']);
Route::get('users/show/{id}', [UserController::class, 'show']);
Route::get('users/index', [AuthController::class, 'index']);

Route::get('storage/index', [StorageController::class, 'index']);
Route::get('storage/show/{id}', [StorageController::class, 'show']);
/*--SALE--*/
Route::get('product-sales/index', [ProductSaleController::class, 'index']);  
Route::get('product-sales/show/{id}', [ProductSaleController::class, 'show']);
Route::get('product-sales/getlimit/{limit}', [ProductSaleController::class, 'getLimit']);  
