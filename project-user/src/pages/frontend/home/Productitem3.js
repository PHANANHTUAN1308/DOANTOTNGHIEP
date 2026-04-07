/* eslint-disable no-unused-vars */
import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import productservice from "../../../service/ProductSevice";
import { Link } from "react-router-dom";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";
function Productitem3() {
    const [products, setProducts] = useState([]);
    const [limit, setLimit] = useState(4);
    const [loading, setLoading] = useState(true);
    useEffect(function () {
        const delayFetch = setTimeout(async function () {
            await productservice.getProductByCategoryIdAndLimit(127, limit, 1)
                .then(function (result) {
                    setProducts(result.data.products);
                    setLoading(false);
                });
        }, 4800);

        return function cleanup() {
            clearTimeout(delayFetch);
        };
    }, [products, limit]);
    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0";
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    return (
        <>
            <p>Bộ sưu tập nước hoa</p>
            <div className="pro-container">
                {loading && <CardSkeleton cards={4} />}
                {products.map(function (item, index) {
                    return (
                        <Link className="pro" key={item.id} to={"/chi-tiet-san-pham/" + item.slug + "/" + item.category_id}>
                            <img src={urlImage + 'product/' + item.image} alt="" />
                            <div className="des">
                                <span>{item.brand}</span>
                                <h5>{item.name}</h5>

                                <h4>{formatNumberWithCommas(item.price)} ₫</h4>
                            </div>
                            <div >
                                <div className="cart-product" ><FaCartShopping /></div>
                            </div>
                        </Link>
                    )
                })}
            </div>
            <nav>
                <ul className="pagination justify-content-center">
                    <button className="btn btn-sm btn-danger" onClick={() => setLimit(limit + 4)}>Xem thêm</button>
                </ul>
            </nav>
        </>
    );
}
export default Productitem3;