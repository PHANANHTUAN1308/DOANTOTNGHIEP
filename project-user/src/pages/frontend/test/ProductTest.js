/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-vars */
import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Form } from "react-bootstrap";
import { Table } from "react-bootstrap";
import { InputGroup } from "react-bootstrap";
let dataproduct = [{
    "id": 1,
    "thuong_hieu": "Adidas",
    "ten_san_pham": "Cartoon Astroant T-Shirts",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 2,
    "thuong_hieu": "Nike",
    "ten_san_pham": "Ao mua lang",
    "gia": "76$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 3,
    "thuong_hieu": "Gucci",
    "ten_san_pham": "Ao mua nong",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 4,
    "thuong_hieu": "Adidas",
    "ten_san_pham": "Ao phong phanh",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 5,
    "thuong_hieu": "Pro",
    "ten_san_pham": "Ao khong danh cho nguoi ngheo",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 6,
    "thuong_hieu": "Niga",
    "ten_san_pham": "Ao danh cho da den",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 7,
    "thuong_hieu": "Danden",
    "ten_san_pham": "Cam on vi da den",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
{
    "id": 8,
    "thuong_hieu": "Audi",
    "ten_san_pham": "Chiec xe hoi di lac",
    "gia": "78$",
    "anh": "../../../assets/img/products/f1.jpg"

},
]

function ProductTest() {
    const [search, setSearch] = useState ('')
    return (
        <>
            <Form>
                <InputGroup className='my-3'>
                    <Form.Control
                        onChange={(e) => setSearch(e.target.value)}
                        pleaceholder='Search contacts' />
                </InputGroup>
            </Form>
            <section id="product1" className="section-p1">
                <div className="pro-container">
                    {dataproduct.filter((item)=>{
                        return search.toLowerCase() === '' ? item : item.ten_san_pham.toLowerCase().includes(search);
                    }).map((item) => (
                        <div className="pro">
                            <img src={require("../../../assets/img/products/f1.jpg")} alt="" />
                            <div className="des">
                                <span>{item.thuong_hieu}</span>
                                <h5>{item.ten_san_pham}</h5>
                                <div className="star">
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                    <i className="fas fa-star" />
                                </div>
                                <h4>{item.gia}</h4>
                            </div>
                            <a href="#"><div id="cart-product"><FaCartShopping /></div></a>
                        </div>
                    ))}
                </div>
            </section>
            <section id="pagination" class="section-p1">
                <a href="#">1</a>
                <a href="#">2</a>
                <a href="#"><i class="fal fa-long"></i></a>
            </section>
        </>


    );
}
export default ProductTest;
