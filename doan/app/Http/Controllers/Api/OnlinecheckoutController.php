<?php

namespace App\Http\Controllers\Api;
use Illuminate\Support\Facades\Cache;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class OnlinecheckoutController extends Controller
{
    function execPostRequest($url, $data)
{
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "POST");
    curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, array(
            'Content-Type: application/json',
            'Content-Length: ' . strlen($data))
    );
    curl_setopt($ch, CURLOPT_TIMEOUT, 5);
    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 5);
    //execute post
    $result = curl_exec($ch);
    //close connection
    curl_close($ch);
    return $result;
}
    public function online_checkout(Request $request)
    {
        $type = $request->type;
        if($type == 'MOMO'){

         $endpoint = "https://test-payment.momo.vn/v2/gateway/api/create";


            $partnerCode = 'MOMOBKUN20180529';
            $accessKey = 'klm05TvNBzhg7h7j';
            $secretKey = 'at67qH6mk8w5Y1nAyMoYKMWACiEi2bsa';
            $orderInfo = "Thanh toán qua MoMo";
            $amount = $request->total;
            $orderId = rand(00,9999);
            $redirectUrl = "http://localhost:3001/thankyou";
            $ipnUrl = "http://localhost:3001/thankyou";
            $extraData = "";
                $partnerCode = $partnerCode;
                $accessKey = $accessKey;
                $serectkey = $secretKey;
                $orderId = $orderId; // Mã đơn hàng
                $orderInfo = $orderInfo;
                $amount = $amount;
                $ipnUrl = $ipnUrl;
                $redirectUrl = $redirectUrl;
                $extraData = $extraData;
            
                $requestId = time() . "";
                $requestType = "payWithMethod";
                //$extraData = ($_POST["extraData"] ? $_POST["extraData"] : "");
                //before sign HMAC SHA256 signature
                $rawHash = "accessKey=" . $accessKey . "&amount=" . $amount . "&extraData=" . $extraData . "&ipnUrl=" . $ipnUrl . "&orderId=" . $orderId . "&orderInfo=" . $orderInfo . "&partnerCode=" . $partnerCode . "&redirectUrl=" . $redirectUrl . "&requestId=" . $requestId . "&requestType=" . $requestType;
                $signature = hash_hmac("sha256", $rawHash, $serectkey);
                $data = array('partnerCode' => $partnerCode,
                    'partnerName' => "Test",
                    "storeId" => "MomoTestStore",
                    'requestId' => $requestId,
                    'amount' => $amount,
                    'orderId' => $orderId,
                    'orderInfo' => $orderInfo,
                    'redirectUrl' => $redirectUrl,
                    'ipnUrl' => $ipnUrl,
                    'lang' => 'vi',
                    'extraData' => $extraData,
                    'requestType' => $requestType,
                    'signature' => $signature);
                $result = $this->execPostRequest($endpoint, json_encode($data));
                $jsonResult = json_decode($result, true);  // decode json
            
                //Just a example, please check more in there
            
               return $jsonResult;
    }
        if($type == 'VNPAY'){
            $vnp_Url = "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";
            $vnp_Returnurl = "http://localhost:3001/thankyou";
            $vnp_TmnCode = "HMESJJ48";//Mã website tại VNPAY 
            $vnp_HashSecret = "WRRSOTDQR36T7O5YC34E3HGKAGO8RI0Q"; //Chuỗi bí mật
            
            $vnp_TxnRef = rand(00,9999); //Mã đơn hàng. Trong thực tế Merchant cần insert đơn hàng vào DB và gửi mã này sang VNPAY
            $vnp_OrderInfo = 'Noi dung thanh toan';
            $vnp_OrderType = 'billpayment';
            $vnp_Amount = $request->total * 100;
            $vnp_Locale = 'vn';
            $vnp_BankCode = 'NCB';
            $vnp_IpAddr = $_SERVER['REMOTE_ADDR'];
            //Add Params of 2.0.1 Version
            //$vnp_ExpireDate = $_POST['txtexpire'];
            //Billing
            //$vnp_Bill_Mobile = $_POST['txt_billing_mobile'];
           // $vnp_Bill_Email = $_POST['txt_billing_email'];
            //$fullName = trim($_POST['txt_billing_fullname']);
           // if (isset($fullName) && trim($fullName) != '') {
                //$name = explode(' ', $fullName);
                //$vnp_Bill_FirstName = array_shift($name);
                //$vnp_Bill_LastName = array_pop($name);
            //}
            //$vnp_Bill_Address=$_POST['txt_inv_addr1'];
           // $vnp_Bill_City=$_POST['txt_bill_city'];
            //$vnp_Bill_Country=$_POST['txt_bill_country'];
           // $vnp_Bill_State=$_POST['txt_bill_state'];
            // Invoice
            //$vnp_Inv_Phone=$_POST['txt_inv_mobile'];
            //$vnp_Inv_Email=$_POST['txt_inv_email'];
            //$vnp_Inv_Customer=$_POST['txt_inv_customer'];
            //$vnp_Inv_Address=$_POST['txt_inv_addr1'];
            //$vnp_Inv_Company=$_POST['txt_inv_company'];
            //$vnp_Inv_Taxcode=$_POST['txt_inv_taxcode'];
            //$vnp_Inv_Type=$_POST['cbo_inv_type'];
            $inputData = array(
                "vnp_Version" => "2.1.0",
                "vnp_TmnCode" => $vnp_TmnCode,
                "vnp_Amount" => $vnp_Amount,
                "vnp_Command" => "pay",
                "vnp_CreateDate" => date('YmdHis'),
                "vnp_CurrCode" => "VND",
                "vnp_IpAddr" => $vnp_IpAddr,
                "vnp_Locale" => $vnp_Locale,
                "vnp_OrderInfo" => $vnp_OrderInfo,
                "vnp_OrderType" => $vnp_OrderType,
                "vnp_ReturnUrl" => $vnp_Returnurl,
                "vnp_TxnRef" => $vnp_TxnRef,
                /*"vnp_ExpireDate"=>$vnp_ExpireDate
                "vnp_Bill_Mobile"=>$vnp_Bill_Mobile,
                "vnp_Bill_Email"=>$vnp_Bill_Email,
                "vnp_Bill_FirstName"=>$vnp_Bill_FirstName,
                "vnp_Bill_LastName"=>$vnp_Bill_LastName,
                "vnp_Bill_Address"=>$vnp_Bill_Address,
                "vnp_Bill_City"=>$vnp_Bill_City,
                "vnp_Bill_Country"=>$vnp_Bill_Country,
                "vnp_Inv_Phone"=>$vnp_Inv_Phone,
                "vnp_Inv_Email"=>$vnp_Inv_Email,
                "vnp_Inv_Customer"=>$vnp_Inv_Customer,
                "vnp_Inv_Address"=>$vnp_Inv_Address,
                "vnp_Inv_Company"=>$vnp_Inv_Company,
                "vnp_Inv_Taxcode"=>$vnp_Inv_Taxcode,
                "vnp_Inv_Type"=>$vnp_Inv_Type*/
            );
            
            if (isset($vnp_BankCode) && $vnp_BankCode != "") {
                $inputData['vnp_BankCode'] = $vnp_BankCode;
            }
            //if (isset($vnp_Bill_State) && $vnp_Bill_State != "") {
                //$inputData['vnp_Bill_State'] = $vnp_Bill_State;
            //}
            
            //var_dump($inputData);
            ksort($inputData);
            $query = "";
            $i = 0;
            $hashdata = "";
            foreach ($inputData as $key => $value) {
                if ($i == 1) {
                    $hashdata .= '&' . urlencode($key) . "=" . urlencode($value);
                } else {
                    $hashdata .= urlencode($key) . "=" . urlencode($value);
                    $i = 1;
                }
                $query .= urlencode($key) . "=" . urlencode($value) . '&';
            }
            
            $vnp_Url = $vnp_Url . "?" . $query;
            if (isset($vnp_HashSecret)) {
                $vnpSecureHash =   hash_hmac('sha512', $hashdata, $vnp_HashSecret);//  
                $vnp_Url .= 'vnp_SecureHash=' . $vnpSecureHash;
            }
            $returnData = array('code' => '00'
                , 'message' => 'success'
                , 'data' => $vnp_Url);
                if (isset($_POST['redirect'])) {
                    header('Location: ' . $vnp_Url);
                    die();
                } else {
                    echo json_encode($returnData);
                };

            
        }
        if($type == 'COD'){

            return $type;
        }
    }
}

