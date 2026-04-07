/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import productservice from "../../../service/ProductSevice";
import { urlImage } from "../../../config";
import categoryservice from "../../../service/CategorySevice";

function Large({filters}) {
    const [items, setItems] = useState([]);
    const [categorys, setCategorys] = useState([]);
    const [products, setProducts] = useState([]);
    useEffect(function () {
        (async function () {
            await productservice.getProductAll(20, 1)
                .then(function (result) {
                    setProducts(result.data.products);
                    setItems(result.data.products);
                }
                );
            await categoryservice.getAll()
                .then(function (result) {
                    setCategorys(result.data.data);
                }
                );
        })();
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
    
    return (
        <>
            <div className="pro-container-list">
            {products.map(function (item, index) {
                   if (item.sale === 1) {
                    item.price = item.price_sale;
                  }
                    return (
           
                         <Link   className="list" key={index} to={"/chi-tiet-san-pham/" + item.slug + "/" + item.category_id} style={{ width: '100%', height: 'auto' }}>
                        <div className="img-container">
                            <img src={urlImage + 'product/' + item.image} alt="" style={{ width: '266px', height: '266px' , marginRight: '15px'}}/>
                        </div>
                        <div className="info">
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
                                <p>{item.description}</p>
                            </div>
                           
                                
                            </Link>
                    
                 
                )})}
            </div>


        </>

    );
}
export default Large;
