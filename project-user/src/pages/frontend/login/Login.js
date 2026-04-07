import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa6";
import userservice from "../../../service/UserSevice";
import { toast } from 'react-toastify';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Google from "../../../components/Google";

function Login() {
  let navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  function login(e) {
    e.preventDefault();
    var user = new FormData();
    user.append('email', email);
    user.append('password', password);
    user.append('roles', 2);
    userservice.loginApi(user).then(function (res) {
      if (res.data.success === true) {
        navigate("/profile");
        toast.success('Đăng nhập thành công');
        window.location.reload();
        localStorage.setItem('user', JSON.stringify(res.data.data));
      } else {
       toast.warning('Tài khoản hoặc mật khẩu sai');
      }
    })
  }
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      navigate("/profile");
    }
  }, [navigate]);
  return (
    <>
      <div id="login">
        <section className="wrapper">
          <form action="" onSubmit={login}>
            <h1>Đăng nhập</h1>
            <div className="input-box">
              <input type="text" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
              <FaUser className="icon" />
            </div>
            <div className="input-box">
              <input type="password" placeholder="Password"  onChange={(e) => setPassword(e.target.value)} />
              <FaLock className="icon" />
            </div>
            <div className="remember-forgot">
              <label><input type="checkbox" />Lưu tài khoản</label>
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid*/}
              <a href="#">Quên mật khẩu ?</a>
            </div>
            <button type="submit">Đăng nhập</button>
            <GoogleOAuthProvider clientId="848539045851-d8nso6ankli363687ojfn33vfvk9392s.apps.googleusercontent.com">
              <Google/>
            </GoogleOAuthProvider>
            <div></div>
            <div className="register-link">
              <p>Bạn chưa có tài khoản ? <Link to="/register">Đăng ký</Link></p>
            </div>

          </form>
        </section>
      </div>

    </>



  );
}

export default Login;