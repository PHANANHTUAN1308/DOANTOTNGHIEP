<!DOCTYPE html>
<html>
<head>
    <title>Email Xác nhận đăng ký</title>
</head>
<body>
    <h1>Xác thực đăng ký tài khoản</h1>
    <p>Dear {{ $name }},</p>
    <p>Cảm ơn bạn đã đăng ký. Vui lòng nhấp vào liên kết bên dưới để xác minh địa chỉ email của bạn:</p>
    <p>
        <button><a href="{{ $verificationUrl }}">Xác nhận đăng ký</a></button>
    </p>
    <p>
    Nếu bạn chưa tạo tài khoản thì không cần thực hiện thêm hành động nào.</p>
    <p>Trân trọng,<br>Website LTC&PAT</p>
</body>
</html>
