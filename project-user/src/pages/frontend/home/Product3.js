/* eslint-disable no-unused-vars */
import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import productservice from "../../../service/ProductSevice";
import { Link} from "react-router-dom";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";
import Productitem1 from "./Productitem1";
import Productitem2 from "./Productitem2";
import Productitem3 from "./Productitem3";
function Product3() {
  const [products, setProducts] = useState([]);
  const [limit, setLimit] = useState(4);
  const [product, setProduct] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading,setLoading]= useState(true);
  useEffect(function () {
    const delayFetch = setTimeout(async function () {
      await productservice.getProductByCategoryIdAndLimit(12, limit, 1)
        .then(function (result) {
          setProducts(result.data.products);
          setLoading(false);
        });
    }, 500);

    return function cleanup() {
      clearTimeout(delayFetch);
    };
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
        <h2>Sản phẩm theo danh mục</h2>
        <Productitem1/>
        <Productitem2/>
        <Productitem3/>
      </section>

    </div>
  );
}
export default Product3;