import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { urlImage } from "../../../config";
import topicservice from "../../../service/TopicSevice";

function Contentblog() {
    const [topic, setTopic] = useState([]);
    const { slug } = useParams();
    useEffect(() => {
        const fetchData = async () => {
            const timer = setTimeout(async () => {
                try {
                    const result = await topicservice.getTopicBySlug(slug);
                    if (result.data.success === true) {
                        setTopic(result.data.topic);
                    }
                } catch (error) {
                    console.error("Error fetching topic data: ", error);
                }
            }, 600);
    
            return () => clearTimeout(timer);
        };
    
        fetchData();
    }, [topic,slug]);
    return (
        <>
            <section className="blog-content">
                <div className="img">
                    <img src={urlImage + 'topic/' + topic.image} alt=""  />
                </div>
                <h1 className="detail-title">
                    <span data-role="title">{topic.name}</span>
                </h1>

                <div className="detail">
                    <p>{topic.description}</p>
                    <p>Trong cái nắng oi bức của mùa hè năm nay, thế giới thời trang lại rực rỡ sắc màu với những xu hướng mới đầy cuốn hút. Dường như mỗi bước chân đi qua đều là một câu chuyện kể về cái đẹp, từ những gam màu tươi sáng cho đến những đường nét thiết kế tinh tế.

                        Nếu như dạo bước ra phố, chẳng khó để bắt gặp những cô gái mặc váy xòe nhẹ nhàng, hay những chàng trai khoác áo sơ mi đơn giản nhưng vẫn cuốn hút. Thấu hiểu tâm lý của giới trẻ ngày nay, các nhãn hiệu thời trang đều hướng đến việc mang lại sự thoải mái và tự tin cho người mặc.

                        Không chỉ dừng lại ở gam màu pastel dịu dàng, mùa này còn chứng kiến sự trở lại của những màu sắc táo bạo như đỏ rực, xanh biển sâu hay cam nóng bỏng, tạo ra một bức tranh thời trang phóng khoáng và đầy ánh sáng.

                        Với những chất liệu mềm mại và thoáng đãng, thời trang mùa hè năm nay còn đặc biệt chú trọng đến việc tôn lên vẻ ngoài tự nhiên và thanh lịch của người mặc. Áo suông, quần lửng, váy xếp ly... những thiết kế đơn giản nhưng tinh tế đã trở thành nguồn cảm hứng không thể chối từ cho các tín đồ thời trang.

                        Hãy cùng nhau bước vào thế giới thời trang đầy màu sắc và sự mới lạ, để thấu hiểu và trải nghiệm những điều tuyệt vời mà nó mang lại!

                        Hy vọng văn bản trên đưa ra một cái nhìn tổng quan và hấp dẫn về tin tức thời trang cho bạn! Nếu cần thêm sự tư vấn hoặc hỗ trợ, đừng ngần ngại để lại yêu cầu.</p>
                </div>
            </section>
        </>

    );
}
export default Contentblog;