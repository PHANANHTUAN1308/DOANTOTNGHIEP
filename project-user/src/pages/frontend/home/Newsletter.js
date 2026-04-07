import React from "react";
function Newsletter() {
    return (
        <section className="newsletter section-p1 section-m1" >
        <div className="newstext">
          <h4>Đăng ký nhận bản tin</h4>
          <p>Nhận thông tin cập nhật qua Email về cửa hàng mới nhất của chúng tôi và <span>ưu đãi đặc biệt</span></p>
        </div>
        <div className="from">
          <input type="text" placeholder="Địa chỉ email của bạn" />
          <button className="normal">Đăng ký</button>
        </div>
      </section>
      

    );
}
export default Newsletter;
