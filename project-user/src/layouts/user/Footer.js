/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-useless-constructor */
import { Component } from "react";
import { Link } from "react-router-dom";

class Footer extends Component {
    constructor(props) {
        super(props);
    }
    state = {};
    render() {
        return (
            <footer className="section-p1">
                <div className="col">
                    <img src={require("../../assets/img/logo.png")} alt="" />
                    <h4>Liên hệ</h4>
                    <p><strong>Địa chỉ: </strong> 20 Tăng Nhơn Phú</p>
                    <p><strong>Điện thoại: </strong> +01 2222 365 / (+91) 01 2345 6789</p>
                    <p><strong>Thời gian làm việc: </strong> 10:00 - 18:00 , Thứ 2 - Thứ 6</p>
                    <div className="follow">
                        <h4>Follow us</h4>
                        <div className="icon">
                            <i className="fab fa-facebook" />
                            <i className="fab fa-twitter" />
                            <i className="fab fa-instagram" />
                            <i className="fab fa-pinterest-p    " />
                            <i className="fab fa-youtube" />
                        </div>
                    </div>
                </div>
                <div className="col">
                    <h4>Về chúng tôi</h4>
                    <Link to="/about">Về chúng tôi</Link>
                    <Link to="/profile">Thông tin giao hàng</Link>
                    <a href="#">Chính sách bảo mật</a>
                    <a href="#">Điểu khoản &amp; Điều kiện</a>
                    <a href="#">Liện hệ chúng tôi</a>
                </div>
                <div className="col">
                    <h4>Tài khoản</h4>
                    <a href="#">Đăng nhập</a>
                    <a href="#">Xem giỏ hàng</a>
                    <a href="#">Sản phẩm yêu thích</a>
                    <a href="#">Theo dõi đơn hàng</a>
                    <a href="#">Trợ giúp</a>
                </div>
                <div className="col install">
                    <h4>Cài đặt</h4>
                    <p>Từ App Store hoặc Google Play</p>
                    <div className="row">
                        <img src={require("../../assets/img/pay/app.jpg")} alt="" />
                        <img src={require("../../assets/img/pay/play.jpg")} alt="" />
                    </div>
                    <p>Cổng thanh toán qua mạng</p>
                    <img src={require("../../assets/img/pay/pay.png")} alt="" />
                </div>
                <div className="copyright">
                    <p>© 2024, LTC & PAT Store</p>
                </div>
            </footer>
        );
    }
}

export default Footer;
