import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import productservice from "../../../service/ProductSevice";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";
import { toast } from "react-toastify";
function ProductCategory() {
    const { category_id } = useParams();
    const [limit, setLimit] = useState(8);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFirstRun, setIsFirstRun] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (isFirstRun || category_id !== undefined || limit !== undefined) {
                setLoading(true);
                setIsFirstRun(false);
                const delayFetch = setTimeout(async () => {
                    try {
                        const result = await productservice.getProductByCategoryIdAndLimit(category_id, limit);
                        setProducts(result.data.products);
                        setLoading(false);
                    } catch (error) {
                        toast.warning("Lỗi không xác định")
                    }
                }, 500);
                return function cleanup() {
                    clearTimeout(delayFetch);
                };
            }
        };
        fetchData();
    }, [category_id, isFirstRun, limit]);

    useEffect(() => {
        const resetFirstRun = async () => {
            setIsFirstRun(true);
        };
        resetFirstRun();
    }, [category_id, limit]);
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
                    {loading && <CardSkeleton cards={8} />}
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
export default ProductCategory;