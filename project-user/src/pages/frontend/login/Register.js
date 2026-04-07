import React from "react";
import {  useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser ,FaLock } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import userservice from "../../../service/UserSevice"
function Register() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    async function userStore(event) {
      event.preventDefault();
      var user = new FormData();
      user.append("name", "name");
      user.append("email", email);
      user.append("phone", "phone");
      user.append("username", username);
      user.append("password", password);
      user.append("address", "address");
      user.append("roles", 2);
      user.append("status", 1);
      await userservice.create(user).then(function (res) {
        alert(res.data.message);
        navigate("/login", { replace: true });
  
      });
  
    }
    return (
        <>
        <div id="register">
        <section  className="wrapper">
            <form action="" onSubmit={userStore} method="post">
                <h1>Đăng ký</h1>
                <div className="input-box">
                    <input type="text" placeholder="Tài khoản" required value={username} onChange={(e) => setUsername(e.target.value)}/>
                    <FaUser className="icon"/>
                </div>
                <div className="input-box">
                    <input type="text" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
                    <IoIosMail className="icon"/>
                </div>
                <div className="input-box">
                    <input type="password" placeholder="Mật khẩu" required value={password} onChange={(e) => setPassword(e.target.value)}/>
                    <FaLock className="icon"/>
                </div>
                <button type="submit">Đăng ký</button>
                <div className="register-link">
                    <p>Bạn đã có tài khoản ? <Link to="/login">Đăng nhập</Link></p>
                </div>

            </form>
        </section>
        </div>
      </>
      
      

    );
}
export default Register;