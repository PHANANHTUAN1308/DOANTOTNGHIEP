import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import saleservice from "../../../service/SaleService";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";
function Product2() {
    //₫
    const [productsale, setProductsale] = useState([]);
    const [limit, setLimit] = useState(4);
    const [loading, setLoading] = useState(true);
    useEffect(function () {
        (async function () {
            setTimeout(async function () {
                await saleservice.getLimit(limit)
                    .then(function (result) {
                        setProductsale(result.data.data);
                        setLoading(false);
                    });
            }, 500);
        })();
    }, [limit]);

    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0";
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    return (
        <div className="section-p1">
            <section className="product1">
                <h2>Sản phẩm giảm giá</h2>
                <p>Giảm giá lên đến 50%</p>
                <div className="pro-container">
                    {loading && <CardSkeleton cards={8} />}
                    {productsale.map(function (item, index) {
                        return (
                            
                            <Link className="pro" key={item.in} to={"/chi-tiet-san-pham/" + item.product.slug + "/" + item.product.category_id}>
                                <div className="image-container">
                                    <img src={urlImage + 'product/' + item.product.image} alt="" />
                                    <div className="product-sale" id="discount"><span>SALE</span>
                                        <span>{item.discount}%</span>
                                    </div>

                                </div>
                                <div className="des">
                                    <span>{item.brand}</span>
                                    <h5>{item.name}</h5>
                                    <div className="star">
                                        <i className="fas fa-star" />
                                        <i className="fas fa-star" />
                                        <i className="fas fa-star" />
                                        <i className="fas fa-star" />
                                        <i className="fas fa-star" />
                                    </div>
                                    <h4><del>{ formatNumberWithCommas(item.product.price ) } ₫</del></h4>

                                    <h4>{formatNumberWithCommas(item.price_sale)} ₫</h4>

                                </div>
                                <Link to={"/chi-tiet-san-pham/" + item.slug + "/" + item.category_id}>
                                    <div className="cart-product"><FaCartShopping /></div>
                                </Link>
                            </Link>
                        )
                    })}
                </div>
                <nav>
                    <ul className="pagination justify-content-center">
                        <button className="btn btn-sm btn-danger" onClick={() => setLimit(limit + 4)}>Xem thêm</button>
                    </ul>
                </nav>
            </section>

        </div>

    );
}
export default Product2;