import React, { useEffect, useState } from "react";
import "./Orderdetail.css";
import userservice from "../../../service/UserSevice";
import orderservice from "../../../service/OrderSevice";
import orderdetailservice from "../../../service/OrderdetailSevice";
import productservice from "../../../service/ProductSevice";
import { urlImage } from "../../../config";
import { Link,useParams } from "react-router-dom";
import CardSkeleton from "../../../components/CardSkeleton";
function Orderdetail() {
    const [order, setOrder] = useState({});
    // eslint-disable-next-line no-unused-vars
    const [user, setUser] = useState({});
    const [orderDetails, setOrderDetails] = useState([]);
    const [loading,setLoading]= useState(true);
    const { id } = useParams();
    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0"; 
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    useEffect(() => {
        async function fetchData() {
            try {
                const orderResponse = await orderservice.getById(id);
                const orderData = orderResponse.data.data;
                setOrder(orderData);

                const userResponse = await userservice.getById(orderData.user_id);
                setUser(userResponse.data.data);

                const orderDetailsResponse = await orderdetailservice.getById(id);
                const orderDetailsData = orderDetailsResponse.data.data;
                setOrderDetails(orderDetailsData);

                const updatedOrderDetails = await Promise.all(orderDetailsData.map(async detail => {
                    const productResponse = await productservice.getById(detail.product_id);
                    return {
                        ...detail,
                        productName: productResponse.data.data.name,
                        productImg: productResponse.data.data.image
                    };
                }));
                setOrderDetails(updatedOrderDetails);
                setLoading(false);
            } catch (error) {
            }
        }
        fetchData();
    }, [id]);
    return (
        <section className="order-detail">
            <main className="detail">
                <section>
                    <div className="menu">
                        <Link className="bt" to="/profile">
                            <svg enableBackground="new 0 0 11 11" viewBox="0 0 11 11" x="0" y="0" className="shopee-svg-icon icon-arrow-left"><g><path d="m8.5 11c-.1 0-.2 0-.3-.1l-6-5c-.1-.1-.2-.3-.2-.4s.1-.3.2-.4l6-5c .2-.2.5-.1.7.1s.1.5-.1.7l-5.5 4.6 5.5 4.6c.2.2.2.5.1.7-.1.1-.3.2-.4.2z"></path></g>
                            </svg>
                            <span>TRỞ LẠI</span>
                        </Link>
                        <div className="tag-1">
                            <span tabIndex="0">MÃ ĐƠN HÀNG. {order.name}</span>
                            <span className="tag-2">|</span>
                            <span className="tag-3"  tabIndex={0}>
                                {order.status === 1 ? 'Đơn hàng đang xử lí' :
                                 order.status === 2 ? 'Đang giao' :
                                 order.status === 3 ? 'Giao thành công' : ''}
                            </span>
                        </div>
                    </div>
                </section>
                <section>

                    <div className="peteXU">
                    </div><div><div className="TCV5k7"><div className="CwM4QF" tabIndex={0}>
                        <span>Cảm ơn bạn đã mua sắm tại LTC&PAT Shop!</span><br /></div><div className="m4BV8O">

                        </div>
                    </div>
                    </div>
                </section>
                <section>

                    <div>
                        <div className="TWLNg9">
                            <div className="qJkRlY" />
                        </div>
                        <div className="As_i5J">
                            <div className="sZoQ_a">
                                <div className="S2fAjM" tabIndex={0}>
                                    Thông tin khách hàng
                                </div>
                                <div className="ECYCKw">
                                    <div className="Azh6RS">
                                        <div>
                                            <div>SPX Express</div>
                                            <div>SPXVN046169599514</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="PC1hTf">
                                <div className="jXhS5s">
                                    <div className="BWtzco" tabIndex={0}>
                                        Tên khách hàng: {order.name_user}
                                    </div>
                                    <div className="rRE7pF">
                                        <span tabIndex={0}>Số điện thoại: {order.phone}</span>
                                        <br />
                                        <span tabIndex={0}>
                                            Địa chỉ: {order.address}
                                        </span>
                                        <br />
                                        <span tabIndex={0}>
                                            Tổng tiền: {formatNumberWithCommas(order.totalprice)} đ
                                        </span>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="product">
                {loading && <CardSkeleton cards={3}/>}
                    {orderDetails.map((item, index) => (
                        <div key={index}>
                            <img alt={item.productName} src={urlImage + 'product/' + item.productImg} />
                            <div>
                                <div><p>Tên sản phẩm:</p> {item.productName}</div>
                                <div><p>Số lượng:</p> {item.qty}</div>
                                <div><p>Giá:</p> {formatNumberWithCommas(item.price * item.qty)} đ</div>
                            </div>
                        </div>
                    ))}
                </section>
            </main >
        </section >
    );
}
export default Orderdetail;