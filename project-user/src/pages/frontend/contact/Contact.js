import React from "react";
import { useState } from "react";
import contactservice from "../../../service/ContactSevice";
import { toast } from "react-toastify";
function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [phone, setPhone] = useState('');
  async function contactStore(event) {
    event.preventDefault();
    var contact = new FormData();
    contact.append("name", name);
    contact.append("email", email);
    contact.append("title", title);
    contact.append("content", content);
    contact.append("phone", phone);
    contact.append("replay_id", 1);
    contact.append("status", 0);
    await contactservice.create(contact).then(function (res) {
      toast.success(res.data.message);
    });
  }
  return (
    <>
      <section id="page-header" className="about-header">
        <h2>#Contact</h2>
        <p>Trang liên hệ: Thông tin liên lạc, hỗ trợ khách hàng. </p>
      </section>
      <section id="contact-details" className="section-p1">
        <div className="details">
          <span>LIÊN LẠC</span>
          <h2>Hãy ghé thăm một trong các địa điểm đại lý của chúng tôi hoặc liên hệ với chúng tôi ngay hôm nay</h2>
          <h3>Trụ sở chính</h3>
          <div>
            <li>
              <i className="fa-solid fa-map" />
              <p>20 Tăng Nhơn Phú</p>
            </li>
            <li>
              <i className="fa-solid fa-envelope" />
              <p>contact@example.com</p>
            </li>
            <li>
              <i className="fa-solid fa-phone" />
              <p>contact@example.com</p>
            </li>
            <li>
              <i className="fa-solid fa-clock" />
              <p>Thứ 2 đến Thứ 6: 9.00 đến 16.00</p>
            </li>
          </div>
        </div>
        <div className="map">
          {/* eslint-disable-next-line jsx-a11y/iframe-has-title*/}
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.746707153144!2d106.77242407451786!3d10.830685758191578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752701a34a5d5f%3A0x30056b2fdf668565!2zQ2FvIMSQ4bqzbmcgQ8O0bmcgVGjGsMahbmcgVFAuSENN!5e0!3m2!1svi!2s!4v1718247863478!5m2!1svi!2s"  width={600} height={450} style={{ border: 0 }} allowFullScreen loading="lazy" />
        </div>
      </section>
      <section id="form-details">
        <form onSubmit={contactStore} method="post">
          <span>ĐỂ LẠI LỜI NHẮN</span>
          <h2>Chúng tôi thích nghe từ bạn</h2>
          <input type="text" placeholder="Tên của bạn" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)}  pattern=".+@.+\.com" size="30"/>
          <input type="text" placeholder="Số điện thoại" value={phone} onChange={(e) => setPhone(e.target.value)} pattern="[0-9]{10}"/>
          <input type="text" placeholder="Chủ đề" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea name id cols={30} rows={10} placeholder="Tin nhắn của bạn" value={content} onChange={(e) => setContent(e.target.value)} />
          <button className="normal" type="submit">Gửi</button>
        </form>
        <div className="people" id="founder">
          <div>
            <img src={require("../../../assets/img/people/ltc.png")} alt="" style={{ width: '90px', height: '90px' }} />
            <p><span>Lê Tấn Cường</span>
              <br />Nhà sáng lập
              <br /> Phone: +0909 777 777
              <br /> Email: contact@example.com
            </p>
          </div>
          <div>
            <img src={require("../../../assets/img/people/pat.png")} alt="" style={{ width: '90px', height: '90px' }} />
            <p><span>Phan Anh Tuấn</span>
              <br /> Nhà đồng sáng lập
              <br /> Phone: +0903 898 891
              <br /> Email: contact@example.com
            </p>
          </div>
        </div>
      </section>
      <section className="newsletter section-p1 section-m1">
        <div className="newstext">
          <h4>Đăng ký nhận bản tin</h4>
          <p>Nhận thông tin cập nhật qua Email về cửa hàng mới nhất của chúng tôi và <span>ưu đãi đặc biệt</span></p>
        </div>
        <div className="from">
          <input type="text" placeholder="Địa chỉ email của bạn" />
          <button className="normal">Đăng ký</button>
        </div>
      </section>
    </>



  );
}
export default Contact;