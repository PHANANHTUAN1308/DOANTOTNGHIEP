import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { InputGroup } from "react-bootstrap";
import { Form } from "react-bootstrap";
const dataproduct = [{
    "id": 1,
    "brand": "DDF Ultra-Lite Oil-Free Moisturizing Dew",
    "name": "Soup - Campbells, Lentil",
    "price": 100,
    "image": "f1"
}, {
    "id": 2,
    "brand": "LORCET HD",
    "name": "Jack Daniels",
    "price": 129,
    "image": "n1"
}, {
    "id": 3,
    "brand": "Sotalol Hydrochloride",
    "name": "Bread - Focaccia Quarter",
    "price": 174,
    "image": "f2"
}, {
    "id": 4,
    "brand": "Doxycycline Monohydrate",
    "name": "Tea - Grapefruit Green Tea",
    "price": 176,
    "image": "n2"
}, {
    "id": 5,
    "brand": "Polyethylene Glycol-3350 and Electrolytes",
    "name": "Artichoke - Fresh",
    "price": 198,
    "image": "f3"
}, {
    "id": 6,
    "brand": "Simvastatin",
    "name": "Mushroom - Oyster, Fresh",
    "price": 169,
    "image": "n3"
}, {
    "id": 7,
    "brand": "Mucor racemosus",
    "name": "Wine - Red, Mosaic Zweigelt",
    "price": 144,
    "image": "f4"
}, {
    "id": 8,
    "brand": "Daytime Cough and Cold",
    "name": "Shrimp, Dried, Small / Lb",
    "price": 141,
    "image": "n4"
}, {
    "id": 9,
    "brand": "Health Mart infants pain and fever",
    "name": "Nut - Pine Nuts, Whole",
    "price": 143,
    "image": "f5"
}, {
    "id": 10,
    "brand": "Plus White Plus EVERY DAY WHITENING",
    "name": "Chicken - Whole",
    "price": 175,
    "image": "n5"
}, {
    "id": 11,
    "brand": "Meperidine Hydrochloride",
    "name": "Mustard Prepared",
    "price": 181,
    "image": "n6"
}, {
    "id": 12,
    "brand": "Saline Mist",
    "name": "Artichoke - Hearts, Canned",
    "price": 122,
    "image": "f6"
}, {
    "id": 13,
    "brand": "CD DIORSNOW UV SHIELD BB CREME LIGHT SHADE WHITE REVEAL UV PROTECTION SPF 50",
    "name": "Squid U5 - Thailand",
    "price": 121,
    "image": "f7"
}, {
    "id": 14,
    "brand": "HYDROCORTISONE",
    "name": "Mushroom - Chantrelle, Fresh",
    "price": 150,
    "image": "n7"
}, {
    "id": 15,
    "brand": "ONDANSETRON",
    "name": "Pastry - Chocolate Chip Muffin",
    "price": 197,
    "image": "n8"
}, {
    "id": 16,
    "brand": "Loratadine",
    "name": "Chocolate Bar - Coffee Crisp",
    "price": 185,
    "image": "f8"
}, {
    "id": 17,
    "brand": "Healthy Accents Muscle Rub",
    "name": "Sauce - Soy Low Sodium - 3.87l",
    "price": 138,
    "image": "n4"
}, {
    "id": 18,
    "brand": "Valsartan and Hydrochlorothiazide",
    "name": "Chicken - Wieners",
    "price": 92,
    "image": "f5"
}, {
    "id": 19,
    "brand": "E-Z-Dose with Liquid Polibar Plus",
    "name": "Wine - Ej Gallo Sonoma",
    "price": 82,
    "image": "n8"
}, {
    "id": 20,
    "brand": "Anti-Bacterial Hand",
    "name": "Wine - Red, Pinot Noir, Chateau",
    "price": 130,
    "image": "f1"
}, {
    "id": 21,
    "brand": "Anticoagulant Citrate Phosphate Dextrose (CPD) Blood-Pack Units in PL 146 Plastic",
    "name": "Containter - 3oz Microwave Rect.",
    "price": 134,
    "image": "n6"
}, {
    "id": 22,
    "brand": "Mirapex",
    "name": "Coffee Swiss Choc Almond",
    "price": 125,
    "image": "f4"
}, {
    "id": 23,
    "brand": "Carvedilol",
    "name": "Beef - Ox Tongue, Pickled",
    "price": 148,
    "image": "n3"
}, {
    "id": 24,
    "brand": "Rodan and Fields",
    "name": "Kirsch - Schloss",
    "price": 108,
    "image": "n8"
}]

function Product1() {
    return (
        <div>
            <div className="section-p1">
                <section className="search" >
                    <div className="col">
                        <h5>Search</h5>
                        <InputGroup>
                            <Form.Control />
                        </InputGroup>
                    </div>


                </section>
            </div>
            <div className="section-p1">
                <section className="product1" >
                    <div className="pro-container">
                        {dataproduct.map(item => (
                            <div className="pro" key={item.id}>
                                <img src={require(`../../../assets/img/products/${item.image}.jpg`)} alt="" />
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
                                    <h4>{item.price}</h4>
                                </div>
                                <Link to="/product-detail">
                                    <div className="cart-product"><FaCartShopping /></div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            <div className="section-p1">
                <section className="pagination">
                </section>
            </div>
        </div>


    );
}
export default Product1;
