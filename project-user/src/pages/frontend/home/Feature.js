import React from "react";
const data = [{
    "id": 1,
    "caption": "Giao hàng miến phí",
    "image": "f1"
}, {
    "id": 2,
    "caption": "Đặt hàng qua mạng",
    "image": "f2"
},
{
    "id": 3,
    "caption": "Tiết kiệm tài chính",
    "image": "f3"
},
{
    "id": 4,
    "caption": "Khuyến mãi ngập tràn",
    "image": "f4"
},
{
    "id": 5,
    "caption": "Nhân viên thân thiện",
    "image": "f5"
},
{
    "id": 6,
    "caption": "Hỗ trợ 24/7",
    "image": "f6"
},
]

function Feature() {
    return (
        <div className="section-p1">
            <section className="feature" >
                {data.map((item, index) => (
                    <div className="fe-box" key={index}>
                        <img src={require(`../../../assets/img/features/${item.image}.png`)} alt="" />
                        <h6>{item.caption}</h6>
                    </div>
                ))}
            </section>
        </div>

    );
}
export default Feature;