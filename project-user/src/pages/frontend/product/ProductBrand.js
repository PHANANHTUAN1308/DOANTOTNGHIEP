import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import productservice from "../../../service/ProductSevice";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";
function ProductBrand() {
    const { brand_id } = useParams();
    const [limit, setLimit] = useState(8);
    const [products, setProducts] = useState([]);
    const [loading,setLoading]= useState(true);
    useEffect(function () {
        const delay = setTimeout(async function () {
            await productservice.getProductByBrand(brand_id, limit)
                .then(function (result) {
                    setProducts(result.data.product);
                    setLoading(false);
                });
        }, 500);

        return function cleanup() {
            clearTimeout(delay); 
        };
    }, [brand_id, limit]);
    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0"; 
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    return (
        <>
            <div className="product1">
                <p>Sản phẩm bạn đang cần tìm</p>
                <div className="pro-container">
                {loading && <CardSkeleton cards={8}/>}
                    {products.map(function (item, index) {
                        if (item.sale === 1) {
                            item.price = item.price_sale;
                        }
                        return (
                            <Link className="pro" key={index} to={"/chi-tiet-san-pham/" + item.slug + "/" + item.category_id}>
                                <img src={urlImage + 'product/' + item.image} alt="" />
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
                                    <h4>{formatNumberWithCommas(item.price)} ₫</h4>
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
                        <button className="btn btn-sm btn-danger" onClick={() => setLimit(limit + 8)}>Xem thêm</button>
                    </ul>
                </nav>
            </div>
        </>
    );
}
export default ProductBrand;