import React, { useEffect, useState } from "react";
import "./Profile.css";
import orderservice from "../../../service/OrderSevice";
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';

function Profile() {
    const [user, setUser] = useState([]);
    const [order, setOrder] = useState([]);
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('user'));
        if (data) {
            setUser(data);
        }
    }, []);
    useEffect(function () {
        const delay = setTimeout(async function () {
            await orderservice.getByOrder(user.id).then(function (result) {
                setOrder(result.data.data);
            });
        }, 500);
    
        return function cleanup() {
            clearTimeout(delay); 
        };
    }, [user , order]);
    const DeleteData = () => {
        localStorage.removeItem('user');
        window.location.replace("/");
        toast.success('Đã đăng xuất');
    };
    

      const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0"; 
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    return (
        <>
            <div className="container light-style flex-grow-1 container-p-y">
                <h4 className="font-weight-bold py-3 mb-4">
                    Account settings
                </h4>
                <div className="card overflow-hidden">
                    <div className="row no-gutters row-bordered row-border-light">
                        <div className="col-md-3 pt-0">
                            <div className="list-group list-group-flush account-settings-links">
                                <a className="list-group-item list-group-item-action active" data-toggle="list" href="#account-general">Tổng quan</a>
                                <a className="list-group-item list-group-item-action" data-toggle="list" href="#account-info">Thông tin</a>
                                <a className="list-group-item list-group-item-action" data-toggle="list" href="#account-order">Đơn hàng</a>
                            </div>
                        </div>
                        <div className="col-md-9">
                            <div className="tab-content">
                                <div className="tab-pane fade active show" id="account-general">
                                    <div className="card-body media align-items-center">
                                        <img src="https://inkythuatso.com/uploads/images/2022/05/anh-anime-nam-chibi-03-09-02-00.jpg" alt="" className="d-block ui-w-80" />
                                        <div className="media-body ml-4">
                                            <label className="btn btn-outline-primary">
                                                Upload new photo
                                                <input type="file" className="account-settings-fileinput" />
                                            </label> &nbsp;
                                            <button type="button" className="btn btn-default md-btn-flat">Reset</button>
                                            <div className="text-light small mt-1">Allowed JPG, GIF or PNG. Max size of 800K</div>
                                        </div>
                                    </div>
                                    <hr className="border-light m-0" />
                                    <div className="card-body">
                                        <div className="form-group">
                                            <label className="form-label">Họ và tên</label>
                                            <input type="text" className="form-control mb-1" value={user.name} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Tài khoản</label>
                                            <input type="text" className="form-control" value={user.username} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">E-mail</label>
                                            <input type="text" className="form-control mb-1" value={user.email} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Địa chỉ</label>
                                            <input type="text" className="form-control" value={user.address} />
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="account-info">
                                    <div className="card-body pb-2">
                                        <div className="form-group">
                                            <label className="form-label">Tiểu sử</label>
                                            <textarea className="form-control" rows={5} value={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris nunc arcu, dignissim sit amet sollicitudin iaculis, vehicula id urna. Sed luctus urna nunc. Donec fermentum, magna sit amet rutrum pretium, turpis dolor molestie diam, ut lacinia diam risus eleifend sapien. Curabitur ac nibh nulla. Maecenas nec augue placerat, viverra tellus non, pulvinar risus."}/>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Sinh nhật</label>
                                            <input type="text" className="form-control" value={user.birthday} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Quê quán</label>
                                            <input type="text" className="form-control" value={user.country}/>
                                        </div>
                                    </div>
                                    <hr className="border-light m-0" />
                                    <div className="card-body pb-2">
                                        <h6 className="mb-4">Liên hệ</h6>
                                        <div className="form-group">
                                            <label className="form-label">Số điện thoại</label>
                                            <input type="text" className="form-control" value={user.phone}/>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Vai trò</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={user.roles === "2" ? "Khách hàng" : user.roles === "1" ? "Quản lí" : user.roles === "0" ? "Admin" : "Không xác định"}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="account-order">
                                    <div className="card-body pb-2">
                                        <h4 className="mb-4">Đơn hàng của bạn</h4>
                                        {order.map(function (item, index) {
                                            return (
                                                <div className="box-order" key={index}>
                                                    <div className="order-tag">
                                                    <section>
                                                        <div className="tag">Đơn hàng: {item.name}</div>
                                                        <div className="tag">Ghi chú: {item.note}</div>
                                                        <div className="tag">Tổng giá: {formatNumberWithCommas(item.totalprice)}</div>
                                                        <Link to={"/order-detail/"+ item.id} className="tag">Xem chi tiết</Link>
                                                    </section>
                                                </div>              
                                                </div>
                                            );
                                        })}
            
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-right mt-3">
                    <button type="button" className="btn btn-primary" onClick={DeleteData}>Đăng xuất</button>&nbsp;
                    <Link className="btn btn-default" to={`/profile-update/${user.id}`}>Cập nhật dữ liệu</Link>
                </div>
            </div>
        </>



    );
}
export default Profile;