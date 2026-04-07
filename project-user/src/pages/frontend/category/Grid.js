/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import productservice from "../../../service/ProductSevice";
import categoryservice from "../../../service/CategorySevice";
import { urlImage } from "../../../config";
import CardSkeleton from "../../../components/CardSkeleton";

function Grid({ filters, wordEnter }) {
    const [items, setItems] = useState([]);
    // eslint-disable-next-line no-unused-vars
    const [categorys, setCategorys] = useState([]);
    const [products, setProducts] = useState([]);
    const [products_2, setProducts_2] = useState([]);
    const [loading,setLoading]= useState(true);
    useEffect(function () {
        const delayFetch = setTimeout(async function () {
            await productservice.getProductAll(120, 1)
                .then(function (result) {
                    setProducts(result.data.products);
                    setItems(result.data.products);
                    setLoading(false);
                });
            await categoryservice.getAll()
                .then(function (result) {
                    setCategorys(result.data.data);
                });
        }, 1000);
    
        return function cleanup() {
            clearTimeout(delayFetch);
        };
    }, []);
    useEffect(() => {
        if (filters.category !== null && filters.priceRange !== null
        ) {
            if (filters.priceRange.end !== null) {
                setProducts(items.filter((curItem) => curItem.category_id === filters.category && curItem.price >= filters.priceRange.start && curItem.price <= filters.priceRange.end));
            } else {
                setProducts(items.filter((curItem) => curItem.category_id === filters.category && curItem.price >= filters.priceRange.start));
            }
        } else {
            filters.category == null && filters.priceRange !== null ?  filters.priceRange.end !== null ? setProducts(items.filter((curItem) => curItem.price >= filters.priceRange.start && curItem.price <= filters.priceRange.end)) : setProducts(items.filter((curItem) => curItem.price >= filters.priceRange.start)) : filters.category != null && filters.priceRange == null ? setProducts(items.filter((curItem) => curItem.category_id === filters.category)) : setProducts(items);
        }
    }, [filters])
    const filterItems = (catItem) => {
        const filteredProducts = items.filter((curItem) => curItem.category_id === catItem);
        setProducts(filteredProducts); 
    };
    const filterSale = (catItem) => {
        const filteredProducts = items.filter((curItem) => curItem.sale === catItem);
        setProducts(filteredProducts);
    };
    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0"; 
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    useEffect(() => {
setProducts_2(products);
    },[products])
    useEffect(() => {
        setProducts_2(products.slice().filter((item) => item.name.includes(wordEnter.toLowerCase()) || item.slug.includes(wordEnter.toLowerCase())))
    },[wordEnter]) 
    return (
        <>
            <div className="pro-container">
            {loading && <CardSkeleton cards={8} />}
                {products_2.map(function (item, index) {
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
        </>
    );
}
export default Grid;
