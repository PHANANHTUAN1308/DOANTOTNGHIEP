import React, {  useState, useEffect } from "react";
function Thankyou() {
  const [user, setUser] = useState([]);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('user'));
    if (data) {
      setUser(data);
    }
  }, []);
  return (
    <>
      <section id="page-header" className="about-header">
        <h2>#let's_talk</h2>
        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industrys! </p>
      </section>
      <section id="form-details">
        <div >
          <span>Gửi {user.name} từ LTCPAT shop</span>
          <h2>Cảm ơn vì đã đến</h2>
          <p>Chúng tôi xin gửi lời cảm ơn chân thành nhất đến bạn vì đã lựa chọn mua sản phẩm từ LTCPAT Shop. Chúng tôi rất trân trọng việc bạn tin tưởng và chọn lựa sản phẩm của chúng tôi.</p>
          <p>Chúng tôi cam kết luôn nỗ lực hết mình để cung cấp những sản phẩm chất lượng cao và dịch vụ tốt nhất đến quý khách hàng. Sự hài lòng của bạn là niềm vui và động lực lớn lao cho chúng tôi ngày hôm nay và trong tương lai.</p>
          <p>Nếu bạn có bất kỳ thắc mắc hoặc yêu cầu hỗ trợ nào, đừng ngần ngại liên hệ với chúng tôi. Chúng tôi luôn sẵn lòng để giúp đỡ bạn.</p>
          <p>Một lần nữa, xin chân thành cảm ơn bạn đã tin tưởng và ủng hộ LTCPAT Shop</p>
          <span>Trân trọng, Phan Anh Tuấn , LTCPAT Shop</span>
        </div>
        <div className="people">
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
          <h4>Sign Up For Newsletters</h4>
          <p>Get E-Mail updates about our latest shop and <span>special offers</span></p>
        </div>
        <div className="from">
          <input type="text" placeholder="Your email address" />
          <button className="normal">Sign Up</button>
        </div>
      </section>
    </>



  );
}
export default Thankyou;