/* eslint-disable no-unused-vars */
import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import productservice from "../../../service/ProductSevice";
import { Link} from "react-router-dom";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";
function Product1() {
  const [products, setProducts] = useState([]);
  const [limit, setLimit] = useState(8);
  const [product, setProduct] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading,setLoading]= useState(true);
  useEffect(function () {
    const delayFetch = setTimeout(async function () {
      await productservice.getTopSelling(limit)
        .then(function (result) {
          setProducts(result.data.data);
          setLoading(false);
        });
    }, 500);

    return function cleanup() {
      clearTimeout(delayFetch);
    };
  }, [product,limit]);
  const formatNumberWithCommas = (number) => {
    if (number === undefined || number === null) {
        return "0"; 
    }
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
  return (
    <div className="section-p1">
      <section className="product1">
        <h2>Sản phẩm nổi bật</h2>
        <p>Bộ sưu tập được nhiều người yêu thích nhất</p>
        <div className="pro-container">
          {loading && <CardSkeleton cards={8}/>}
          {products.map(function (item, index) {
            return (
              <Link className="pro" key={item.product.id} to={"/chi-tiet-san-pham/" + item.product.slug + "/" + item.product.category_id}>
                <img src={urlImage + 'product/' + item.product.image } alt="" />
                <div className="des">
                  <span>{item.product.brand}</span>
                  <h5>{item.product.name}</h5>
                  <div className="star">
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                    <i className="fas fa-star" />
                  </div>
                  <h4>{formatNumberWithCommas(item.product.price)} ₫</h4>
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
      </section>

    </div>
  );
}
export default Product1;