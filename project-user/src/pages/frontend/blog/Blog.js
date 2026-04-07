import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import topicservice from "../../../service/TopicSevice";
import { urlImage } from "../../../config";
function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const [topics, setTopics] = useState([]);
  const [limit, setLimit] = useState(5);
  useEffect(() => {
    const fetchData = async () => {
      const timer = setTimeout(async () => {
        const result = await topicservice.getLimit(limit);
        setTopics(result.data.topic);
      }, 600);

      return () => clearTimeout(timer);
    };

    fetchData();
  }, [topics,limit]);
  return (

    <>
      <section id="page-header" className="blog-header">

        <h2>#readmore</h2>
        <p>Read all case studies about our products! </p>
      </section>
      <section className="blog">
        {topics.map(function (item, index) {
          return (
            <Link className="blog-box" to={`/bai-viet/${item.slug}`} key={index}>

              <div className="blog-img" key={item.id}>
                <img src={urlImage + 'topic/' + item.image} alt="" />
              </div>
              <div className="blog-details">
                <h4>{item.name}</h4>
                <p>{item.description}
                </p>
                <h1>{item.date_up}</h1>
              </div>
            </Link>
          )
        })}
        <nav>
          <ul className="pagination justify-content-center">
            <button className="btn btn-sm btn-danger" onClick={() => setLimit(limit + 4)}>Xem thêm</button>
          </ul>
        </nav>
      </section>
      <div className="section-p1">
      </div>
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
export default Blog;