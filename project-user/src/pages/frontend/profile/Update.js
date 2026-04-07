/* eslint-disable no-unused-vars */
import { Link, useNavigate, useParams } from "react-router-dom";
import userservice from "../../../service/UserSevice";
import { useEffect, useState } from "react";
import { toast } from 'react-toastify';

function ProfileUpdate() {
    const navigate = useNavigate();
    const { id } = useParams("id");

    const [name, setName] = useState("");
    const [country, setCountry] = useState("");
    const [birthday, setBirthday] = useState(0);
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [address, setAddress] = useState("");
    const [roles, setRoles] = useState("");
    const [status, setStatus] = useState(1);
    const [categories, setCategories] = useState([]);
    useEffect(function () {
        (async function () {
            await userservice.getAll().then(function (result) {
                setCategories(result.data.data);
            });
        })();
    }, []);
    const [user, setUser] = useState([]);
    useEffect(
        function () {
            (async function () {
                await userservice.getById(id).then(function (result) {
                    setUser(result.data.data);
                });
            })();
            setName(user.name);
            setEmail(user.email);
            setCountry(user.country);
            setPassword(user.password);
            setBirthday(user.birthday);
            setPhone(user.phone);
            setUsername(user.username);
            setAddress(user.address);
            setRoles(user.roles);
            setStatus(user.status);
        },
        [
            user.phone,
            user.address,
            user.country,
            user.birthday,
            user.roles,
            user.password,
            user.email,
            user.name,
            user.username,
            user.status,
            id,
        ]
    );
    async function userStore(event) {
        event.preventDefault();
        const image = document.querySelector("#image");
        var user = new FormData();
        user.append("name", name);
        user.append("email", email);
        user.append("phone", phone);
        user.append("username", username);
        user.append("password", password);
        user.append("country", country);
        user.append("address", address);
        user.append("roles", 2);
        user.append("status", 1);
        await userservice.update(user, id).then(function (res) {
            toast.success(res.data.message);
            navigate("/profile", { replace: true });
            localStorage.setItem('user', JSON.stringify(res.data.data));
        });
    }
    return (
        <section className="mainList">
            <div className="wrapper-auto">
                <div className="container">
                    <form method="post" onSubmit={userStore}>
                        <div className="card">
                            <div className="card-header" style={{ backgroundColor: "#FFCCFF", padding: 10 }}>
                                <div className="row" >
                                    <div className="col-md-10">
                                        <strong className="title1">Thay đổi thông tin</strong>
                                    </div>
                                    <div className="col-md-2 text-end" style={{ fontWeight: "bold", padding: 10 }}>
                                        <div className="button">
                                            <button type="submit" className="save-user">
                                                Lưu
                                            </button>
                                            <Link to="/profile" className="save-user" style={{ marginLeft: "5px" }}>
                                                Hủy
                                            </Link>
                                            <Link to={"/profile-password/" + id} className="save-user" style={{ marginLeft: "5px" }}>
                                                MK
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-body bg-light text-dark">
                                <div className="row" >
                                    <div className="col-md-12" >
                                        <div className="mb-12" style={{ fontWeight: "bold" }}>
                                            <label htmlFor="name">Tên khách hàng</label>
                                            <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} className="form-control" />

                                        </div>
                                        <div className="mb-12" style={{ fontWeight: "bold" }}>
                                            <label htmlFor="phone">Số điện thoại</label>
                                            <input
                                                name="phone"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="form-control"
                                                pattern="[0-9]{10}"
                                                title="Số điện thoại phải có 10 chữ số"
                                            />
                                        </div>
                                        <div className="mb-12" style={{ fontWeight: "bold" }}>
                                            <label htmlFor="country">Quốc gia </label>
                                            <select name="country" className="form-control" value={country} onChange={(e) => setCountry(e.target.value)}>
                                                <option value="Việt nam">Việt nam</option>
                                                <option value="Mỹ">Mỹ</option>
                                                <option value="Thái lan">Thái lan</option>
                                                <option value="Trung quốc">Trung quốc</option>
                                                <option value="Singapore">Singapore</option>
                                            </select>
                                        </div>
                                        <div className="mb-12" style={{ fontWeight: "bold" }}>
                                            <label htmlFor="birthday">Ngày sinh</label>
                                            <input name="birthday" type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} className="form-control" />

                                        </div>

                                        <div className="mb-12" style={{ fontWeight: "bold" }}>
                                            <label htmlFor="address">Địa chỉ</label>
                                            <input name="address" value={address} onChange={(e) => setAddress(e.target.value)} className="form-control" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default ProfileUpdate;