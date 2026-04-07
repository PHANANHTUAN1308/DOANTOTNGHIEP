import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaOutdent, FaUser, FaSearch } from "react-icons/fa";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { CiCirclePlus, CiCircleMinus } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { FaCircleXmark } from "react-icons/fa6";
import productservice from "../../service/ProductSevice";
import categoryservice from "../../service/CategorySevice";
import { urlImage } from "../../config";
import { useCart } from "../../context/CartContext";
import { toast } from 'react-toastify';
function Header() {
    const [open, setOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [search, setSearch] = useState(false);
    const dropdownRef = useRef(null);
    const [topics, setTopics] = useState([]);
    const [wordEntered, setWordEntered] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [products, setProducts] = useState([]);
    // eslint-disable-next-line no-unused-vars
    const [, setProducts2] = useState([]);
    // eslint-disable-next-line no-unused-vars
    const [user, setUser] = useState([]);
    const [categorys, setCategorys] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            await categoryservice.getAll()
                .then(function (result) {
                    setCategorys(result.data.data);
                });
        };
        const delayLoad = setTimeout(() => {
            fetchData();
        }, 600);

        return () => {
            clearTimeout(delayLoad);
        };
    }, []);
    useEffect(() => {
        const combinedData = products.concat(topics);

        const newFilter = combinedData.filter((value) => {
            return (
                (value.slug && value.slug.toLowerCase().includes(wordEntered.toLowerCase())) ||
                (value.name && value.name.toLowerCase().includes(wordEntered.toLowerCase()))
            );
        });

        if (wordEntered === "") {
            setFilteredData([]);
        } else {
            setFilteredData(newFilter);
        }
    }, [products, wordEntered]);
    useEffect(() => {
        const fetchData = async () => {
            await productservice.getAll()
                .then(function (result) {
                    setProducts(result.data.data);
                    setProducts2(result.data.data);
                });
        };
        const delayLoad = setTimeout(fetchData, 1200);
        return () => {
            clearTimeout(delayLoad);
        };
    }, []);
    useEffect(function () {
        (async function () {
            await productservice.getAll()
                .then(function (result) {
                    setProducts2(result.data.data);
                }
                );
        })();
    }, []);
    const closeSearch = () => {
        setWordEntered("");
        setSearch(false);
    }
    const handleBarClick = () => {
        const nav = document.getElementsByClassName('navbar-header')[0];
        if (nav) {
            nav.classList.add('active');
        }
    };
    const handleCloseClick = () => {
        const nav = document.getElementsByClassName('navbar-header')[0];
        if (nav) {
            nav.classList.remove('active');
        }
    };
    const handCheckoutClick = () => {
        setOpen(false);
    }
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('user'));
        if (data) {
            setUser(data);
        }
    }, []);
    const CheckoutLoginCart = () => {
        if (localStorage.getItem('user')) {
            setOpen(true);
        } else {
            window.location.href = "/login";
        }
    };
    useEffect(() => {
        if (showDropdown) {
            document.addEventListener("click", handleClickOutside);
        } else {
            document.removeEventListener("click", handleClickOutside);
        }
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [showDropdown]);

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setShowDropdown(false);
        }
    };
    const { cart, removeFromCart, updateCart } = useCart();
    const DeleteData = () => {
        localStorage.removeItem('user');
        window.location.reload();
        toast.success('Đã đăng xuất');
    };
    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0";
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };
    return (
        <>
            <section className="header">
                <div><Link to="/"><img src={require("../../assets/img/logo2.png")} className="logo" alt="" style={{ width: "140px", height: "40px" }} /></Link></div>
                <div>
                    <ul className="navbar-header">
                        <li><Link to="/">Trang chủ</Link></li>
                        <li className="nav-container"><Link to="/sidebar">Cửa hàng <IoIosArrowDropdownCircle /></Link>
                            <ul className={`subnav-container nav-dropdown-default`} /*style={{marginLeft: '-138px'}}*/>
                                <div className="subnav-container2">
                                    {categorys
                                        .filter((item) => item.parent_id === 0)
                                        .map((parentItem, index) => {
                                            const subCategories = categorys.filter((item) => item.parent_id === parentItem.id);
                                            return (
                                                <li className="navbar-item" key={index}>
                                                    <Link to={"/product-category/" + parentItem.id} >{parentItem.name}</Link>
                                                    {subCategories.length > 0 && (
                                                        <ul className="navbar-subitem nav-dropdown-default">
                                                            {subCategories.map((childItem, childIndex) => (
                                                                <li className="navbar-subsubitem" key={childIndex}>
                                                                    <Link to={"/product-category/" + childItem.id}>{childItem.name}</Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            );
                                        })}
                                </div>
                            </ul>
                        </li>
                        <li><Link to="/blog">Tin tức</Link></li>
                        <li><Link to="/about">Về chúng tôi</Link></li>
                        <li><Link to="/contact">Liên hệ</Link></li>
                        <li className="lg-bag">

                            <Link to="#" onClick={CheckoutLoginCart}>
                                <FaShoppingBag />
                            </Link>

                            <div className="totalQuantity" >{cart.length}</div>

                        </li>
                        <li className="user-2">
                            <FaUser />
                            <div className="user-customer-active">
                                <div className="user-container">
                                    <div style={{ textAlign: 'center' }}>
                                        <img
                                            src="https://media.istockphoto.com/id/1131073627/vi/vec-to/nam-sinh-avatar.jpg?s=612x612&w=0&k=20&c=Faqk4c8xwS3EdzHnUY-11bot7QNil9Ei-5cuveKmBhc="
                                            style={{ width: "50px", height: "50px", border: "5px" }}
                                            alt=""
                                        />
                                    </div>
                                    <ul style={{ textAlign: 'center' }}>
                                        <li>
                                            <Link to={localStorage.getItem('user') ? "/profile" : "/login"}>
                                                {localStorage.getItem('user') ? "Xem tài khoản" : "Đăng nhập"}
                                            </Link>
                                        </li>
                                        <li><button className="save" onClick={DeleteData}>Đăng xuất</button></li>
                                    </ul>
                                    <ul style={{ textAlign: 'center' }}>
                                        <li></li>
                                        <li></li>
                                        <li></li>
                                    </ul>
                                </div>
                            </div>
                        </li>
                        <li><div onClick={() => setSearch(!search)}><FaSearch /></div></li>
                        <div className="close"><Link to="#" onClick={handleCloseClick}><FaCircleXmark /></Link></div>
                        <div className={`cart-1 ${open === true ? "cart-show" : ""}`}>
                            <h2>Giỏ hàng</h2>
                            <div className="listCart">
                                {cart.map((item, index) => {
                                    return <div className="item" key={index}>
                                        <img src={urlImage + 'product/' + item.product.image} alt="" />
                                        <div className="content">

                                            <div className="name" value={item.user_id}>{item.product.name}</div>
                                            <div className="price">{formatNumberWithCommas(item.product.price)}₫</div>
                                        </div>
                                        <div className="quantity">
                                            <button className="square-button" onClick={() => {
                                                if (item.qty - 1 <= 0) {
                                                    removeFromCart(item.product.id);
                                                } else {
                                                    updateCart(item.product.id, item.qty - 1);
                                                }
                                            }}><CiCircleMinus className="plus-icon" /></button>
                                            <span>{item.qty}</span>
                                            <button className="square-button" onClick={() => updateCart(item.product.id, item.qty + 1)}><CiCirclePlus className="plus-icon" /></button>
                                        </div>
                                        <div className="totalPrice" style={{ whiteSpace: 'nowrap' }}>{` Tổng: ${item.product.price * item.qty}₫ `}</div>
                                    </div>
                                })}
                            </div>
                            <div className="buttons">
                                <div className="close-1" onClick={() => setOpen(false)}>Tắt</div>
                                <div className="checkout" onClick={handCheckoutClick}><Link to="/cart" >Thanh toán</Link></div>
                            </div>

                        </div>
                    </ul>
                </div>


                <div className={`${!search ? "search-wrap" : "search-wrap active"}`}>
                    <div className="container">
                        <div onClick={() => setSearch(!search)} className="search-close js-search-close"><IoMdClose /><span className="icon-close2"></span>
                        </div>
                    </div>
                    <form>
                        <input type="text" name="keyword" className="form-control" autoComplete="off" placeholder="Nhập sản phẩm cần tìm..." onChange={(e) => setWordEntered(e.target.value)} value={wordEntered} />
                    </form>
                    {filteredData.length !== 0 && (
                        <div className="dataResult">
                            {filteredData.slice(0.15).map((value, index) => {
                                return (
                                    <div className="product1">
                                        <div className="pro-container-list">
                                            <Link key={value.id} className="list" onClick={() => closeSearch()} to={"/chi-tiet-san-pham/" + value.slug + "/" + value.category_id} id="search-box" >
                                                <div className="img-container" id="img-search">
                                                    <img src={urlImage + 'product/' + value.image} alt="" />
                                                </div>
                                                <div className="info">
                                                    <h5>Tên:{value.name}</h5>
                                                    <h4>Giá: {value.sale ? formatNumberWithCommas(value.price_sale) : formatNumberWithCommas(value.price)}</h4>
                                                </div>
                                            </Link>
                                        </div>
                                    </div>

                                )
                            })}
                        </div>)}
                </div>
                <div className="mobile">
                    <Link to="/cart"><i><FaShoppingBag /></i></Link>
                    <i className="bar" onClick={handleBarClick}><FaOutdent /></i>
                </div>
            </section >
        </>
    );
}


export default Header;