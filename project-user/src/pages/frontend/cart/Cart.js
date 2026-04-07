/* eslint-disable no-redeclare */
/* eslint-disable no-unused-vars */
import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCircleXmark } from "react-icons/fa6";
import { useCart } from "../../../context/CartContext";
import { urlImage } from "../../../config";
import orderservice from "../../../service/OrderSevice";
import orderdetailservice from "../../../service/OrderdetailSevice";
import { FaMoneyBill } from "react-icons/fa";
import { toast } from 'react-toastify';
function Cart() {
  var total_price = 0;
  const [user, setUser] = useState([]);
  const [status, setStatus] = useState(1);
  const [user_id, setUserId] = useState(0);
  const [order_id, setOrderId] = useState(0);
  const [product_id, setProductId] = useState(0);
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState('COD');
  const { cart, removeFromCart, removeAllFromCart, updateCart } = useCart();
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('user'));
    if (data) {
      setUser(data);
    }
  }, []);
  const total = cart.reduce(
    (total, item) =>
      total +
      (item.product.price_sale !== 0
        ? (item.product.price -
          item.product.price * (item.product.price_sale / 100)) *
        item.qty
        : item.product.price * item.qty),
    0
  );
  const formatNumberWithCommas = (number) => {
    if (number === undefined || number === null) {
      return "0";
    }
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  async function orderStore(event) {

    event.preventDefault();
    var info = new FormData();
    info.append('type', payment);
    info.append('total', cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0));
    if (cart.length === 0) {
      toast.success('Giỏ hàng trống');

    }
    else {
      const result = await orderservice.checkout(info);
      if (result.status === 200) {
        if (payment === 'MOMO') {
          if (result.data.resultCode === 0) {
            var order = new FormData();
            order.append("user_id", user_id);
            order.append("status", status);
            order.append("name", "a");
            order.append("name_user", user.name);
            order.append("phone", user.phone);
            order.append("address", user.address);
            order.append("email", user.email);
            order.append("note", note);
            order.append("totalprice", cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0))
            await orderservice.create(order).then(function (res) {
              cart.forEach(async (item) => {
                var orderdetail = new FormData();
                orderdetail.append("order_id", res.data.data.id);
                orderdetail.append("product_id", item.product.id);
                orderdetail.append("discount", 0);
                orderdetail.append("price", item.product.price);
                orderdetail.append("qty", item.qty);
                await orderdetailservice.create(orderdetail).then(function (res) {
                  removeAllFromCart();
                });
              })
            });
            window.location.replace(result.data.payUrl);
          }
        }
        if (payment === 'VNPAY') {
          if (result.data.code === "00") {
            var order = new FormData();
            order.append("user_id", user_id);
            order.append("status", status);
            order.append("name", "a");
            order.append("name_user", user.name);
            order.append("phone", user.phone);
            order.append("address", user.address);
            order.append("email", user.email);
            order.append("note", note);
            order.append("totalprice", cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0))
            await orderservice.create(order).then(function (res) {
              cart.forEach(async (item) => {
                var orderdetail = new FormData();
                orderdetail.append("order_id", res.data.data.id);
                orderdetail.append("product_id", item.product.id);
                orderdetail.append("discount", 0);
                orderdetail.append("price", item.product.price);
                orderdetail.append("qty", item.qty);
                await orderdetailservice.create(orderdetail).then(function (res) {
                  removeAllFromCart();
                });
              })
            });
            window.location.replace(result.data.data);
          }
        }
        if (payment === 'COD') {
          var order = new FormData();
          order.append("user_id", user_id);
          order.append("status", status);
          order.append("name", "a");
          order.append("name_user", user.name);
          order.append("phone", user.phone);
          order.append("address", user.address);
          order.append("email", user.email);
          order.append("note", note);
          order.append("totalprice", cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0))
          await orderservice.create(order).then(function (res) {
            toast.success(res.data.message);
            cart.forEach(async (item) => {
              var orderdetail = new FormData();
              orderdetail.append("order_id", res.data.data.id);
              orderdetail.append("product_id", item.product.id);
              orderdetail.append("discount", 0);
              orderdetail.append("price", item.product.price);
              orderdetail.append("qty", item.qty);
              await orderdetailservice.create(orderdetail).then(function (res) {
                removeAllFromCart();
              });

            })
          });
        }
      } else {
        alert(result.message);
      }
    }
  }
  useEffect(() => {
    setUserId(user.id);
  }, [user.id]);

  return (
    <>
      <section id="page-header" className="about-header">
        <h2>#let's_talk</h2>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industrys! </p>
      </section>
      <div className="section-p1">
        <section className="cart" >
          <table width="100%">
            <thead>
              <tr>
                <td>Ảnh</td>
                <td>Sản phẩm</td>
                <td>Price</td>
                <td>Số lượng</td>
                <td>Tạm tính</td>
                <td>Xóa</td>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => {
                total_price =
                  total_price + item.product.price * item.qty;
                return (
                  <React.Fragment key={index}>
                    <tr>
                      <td><img src={urlImage + 'product/' + item.product.image} alt="" /></td>
                      <td value={item.user_id}>{item.product.name}</td>
                      <td>{formatNumberWithCommas(item.product.price)}₫</td>
                      <td>{item.qty}</td>
                      <td>{formatNumberWithCommas(( item.product.price) * item.qty)}₫</td>
                      <td onClick={() => removeFromCart(item.product.id)}><FaCircleXmark /></td>
                    </tr>
                  </React.Fragment>)
              })}
            </tbody>
          </table>
        </section>
      </div>
      <div className="section-p1">
        <section className="cart-add" >
          <div className="coupon">
            <div className="subtotal" id="user-cart">
              <h3>Thông tin khách hàng</h3>
              <table className="data table additional-attributes" id="product-attribute-specs-table">
                <tbody>
                  <tr><th className="col label" scope="row">Tên khách hàng: {user.name}</th>
                  </tr>
                  <tr>
                    <th className="col label" scope="row">Email: {user.email}</th>
                  </tr>
                  <tr>
                    <th className="col label" scope="row">Địa chỉ: {user.address}</th>
                  </tr>
                  <tr>
                    <th className="col label" scope="row">Số điện thoại: {user.phone}</th>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="subtotal">
            <h3>Tổng giỏ hàng</h3>
            <table>
              <tbody><tr>
                <td>Tổng tính</td>
                <td>
                  {formatNumberWithCommas(
                    cart.reduce((acc, item) => acc + (item.product.sale  === 1 ? item.product.price_sale : item.product.price) * item.qty, 0)
                  )}₫
                </td>
              </tr>
                <tr>
                  <td>Phí giao hàng</td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td><strong>Tổng</strong></td>
                  <td><strong>{formatNumberWithCommas(
                    cart.reduce((acc, item) => acc + (item.product.sale === 1 ? item.product.price_sale : item.product.price) * item.qty, 0)
                  )}₫</strong></td>
                </tr>
              </tbody>
            </table>
            <h3>Phương thức thanh toán</h3>
            <form onSubmit={orderStore} method="post">
              <div className="custom-control custom-radio">
                <input
                  id="httt-1"
                  type="radio"
                  onChange={(e) => setPayment(e.target.value)}
                  className="custom-control-input"
                  checked={payment === "COD"}
                  value={'COD'}
                />
                <label className="custom-control-label" htmlFor="httt-1">
                  <FaMoneyBill size={24} color="green" className="icon" /> Thanh toán bằng tiền mặt
                </label>
              </div>
              {/* <div className="custom-control custom-radio">
                <input
                  id="httt-3"
                  type="radio"
                  onChange={(e) => setPayment(e.target.value)}
                  checked={payment === "MOMO"}
                  className="custom-control-input"
                  value={'MOMO'}
                />
               <label className="custom-control-label" htmlFor="httt-3">
                  <img src={require("../../../assets/img/MoMo_Logo.png")} style={{ width: "24px", height: "24px" }} className="icon" />Ví điện tử Momo
                </label>
              </div>*/}
              <div className="custom-control custom-radio">
                <input type="radio" id="#input3" onChange={(e) => setPayment(e.target.value)}
                  checked={payment === "VNPAY"}

                  className="custom-control-input"
                  value={'VNPAY'} />
                <label className="custom-control-label" htmlFor="#input3">
                  <img src={require("../../../assets/img/Vnpay_Logo.png")} style={{ width: "24px", height: "24px" }} className="icon" alt="" />Ví điện tử VnPay
                </label>
              </div>
              <div style={{ marginBottom: "10px" }}>
                <div>Ghi chú của bạn:</div>
                <input
                  type="text"
                  name="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)} />
              </div>
              <button className="normal" type="submit">Tiến hành thanh toán</button>
            </form>
          </div>

        </section>
      </div>
    </>




  );
}
export default Cart;