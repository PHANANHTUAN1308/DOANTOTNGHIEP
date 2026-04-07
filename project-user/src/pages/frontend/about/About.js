import React from "react";
import { useEffect } from "react";
function About() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <>
      <section id="page-header" className="about-header">
        <h2>#About</h2>
        <p>Trang về chúng tôi: Giới thiệu công ty, mục tiêu, giá trị.</p>
      </section>
      <section id="about-head" className="section-p1">
        <img src={require("../../../assets/img/about/a6.jpg")} alt="" />
        <div>
          <h2>Chào mừng đến với chúng tôi !</h2>
          <p>Chúng tôi là một đội ngũ nhiệt huyết và đam mê với thời trang nam,
            lấy niềm vui của khách hàng là niềm vui của chúng tôi.
            Với sứ mệnh mang đến những trải nghiệm mua sắm độc đáo và tiện lợi nhất cho các quý ông,
            chúng tôi không ngừng nỗ lực để cung cấp những sản phẩm thời trang chất lượng,
            phong cách và đa dạng nhất trên thị trường.</p>
          <p>
            Tại LTC&PAT Shop, chúng tôi không chỉ cung cấp các sản phẩm thời trang uy tín từ các thương hiệu nổi tiếng mà còn tạo ra những thiết kế độc quyền,
            mang đến sự đa dạng và cá nhân hóa cho từng phong cách.
            Đội ngũ hỗ trợ của chúng tôi luôn sẵn lòng lắng nghe và hỗ trợ quý ông trong mọi vấn đề liên quan đến thời trang.
          </p>
          <p>
            Hãy cùng chúng tôi khám phá và thể hiện phong cách riêng biệt, tỏa sáng và tự tin hơn mỗi ngày.
            LTC&PAT Shop cam kết mang đến cho bạn trải nghiệm mua sắm tuyệt vời và không ngừng đổi mới để đáp
            ứng nhu cầu thị trường và nguyện vọng của khách hàng.
          </p>
          <p>
            Hy vọng rằng phiên bản sửa đổi này phù hợp và mang lại sự hấp dẫn trong việc giới thiệu về dự án của bạn.
            Hãy giữ vững đam mê và nỗ lực xây dựng thương hiệu của mình!
            Nếu cần bất kỳ sự điều chỉnh hoặc hỗ trợ nào khác, đừng ngần ngại để lại tin nhắn.
          </p>
          <abbr title> Trân trọng cảm ơn! </abbr>
          <br />
          {/* eslint-disable-next-line jsx-a11y/no-distracting-elements*/}
          <marquee bgcolor="#ccc" loop={-1} scroolamount={5} width="100%">Hãy đồng hành cùng LTC&PAT Shop và hòa mình vào không gian thời trang nam đẳng cấp!</marquee>
        </div>
      </section>
      <section id="about-app" className="section-p1">
        {/* eslint-disable-next-line jsx-a11y/anchor-is-valid*/}
        <h1>Download Our <a href="#">App</a></h1>
        <div className="video">
          <video autoPlay muted loop src={require("../../../assets/img/about/1.mp4")} />
        </div>
      </section>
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
    </>



  );
}
export default About;