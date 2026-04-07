import React from "react";
import { useEffect, useState } from "react";
import productservice from "../../../service/ProductSevice";
import brandservice from "../../../service/BrandSevice";
import { Link, useParams } from "react-router-dom";
import { urlImage } from "../../../config";
import { useCart } from "../../../context/CartContext";
import { toast } from "react-toastify";
function ProductDetail() {
  const [product, setProduct] = useState([]);
  const [qty, setQty] = useState(1);
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const { slug } = useParams();
  const { category_id } = useParams();
  const [smallImages, setSmallImages] = useState([]);
  const { addToCart } = useCart();
  useEffect(function () {
    (async function () {
      await productservice.getProductBySlugPlus(slug, category_id)
        .then(function (result) {
          if (result.data.success === true) {
            setProduct(result.data.product);
            setProducts(result.data.products);
            setSmallImages(result.data.product.images)
          }
        }
        );
    })();
  }, [slug, category_id]);
  useEffect(
    function () {
      (async function () {
        await brandservice.getAll().then(function (result) {
          setBrands(result.data.data);
        });
      })();
    },
    []
  );
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const [mainImage, setMainImage] = useState('');
  useEffect(() => {
    const storedImage = localStorage.getItem('selectedImage');
    if (storedImage && storedImage.includes(product.image)) {
      setMainImage(storedImage);
    } else {
      setMainImage(`http://localhost/doan/public/images/product/${product.image}`);
    }
  }, [product]);

  const handleSmallImageClick = (image) => {
    setMainImage(`http://localhost/doan/public/images/product/${image}`);
    localStorage.setItem('selectedImage', image);
  }
  const handleClickCart = () => {
    if (localStorage.getItem('user')) {
      addToCart(product, qty);
    } else {
      toast.warning('Vui lòng đăng nhập để thêm vào giỏ hàng');
    }
  };

  const feature = [{
    "id": 1,
    "caption": "Giao hàng nhanh",
    "detail": "Từ 2 - 5 ngày",
    "image": "ghn"
  },
  {
    "id": 2,
    "caption": "Miễn phí vận chuyển",
    "detail": "Đơn hàng từ 399K",
    "image": "free"
  },
  {
    "id": 3,
    "caption": `Theo dõi đơn hàng
    một cách dễ dàng`,
    "detail": "",
    "image": "order"
  },
  {
    "id": 4,
    "caption": "Đổi trả linh hoạt",
    "detail": "Với sản phẩm không áp dụng khuyến mãi",
    "image": "returns"
  },
  {
    "id": 5,
    "caption": `Thanh toán dễ dàng
  nhiều hình thức`,
    "detail": "",
    "image": "pay"
  },
  {
    "id": 6,
    "caption": "Hotline hỗ trợ",
    "detail": "039 9999 365",
    "image": "hotline"
  },


  ]
  const formatNumberWithCommas = (number) => {
    if (number === undefined || number === null) {
      return "0";
    }
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  return (

    <div>
      <div>
        <section id="prodetails" className="section-p1">
          <div className="single-pro-image">
            <img src={mainImage} width="100%" id="MainImg" alt="Product Name" />
            <div className="small-img-group">
              {smallImages.map((item, index) => (
                <div key={index} className="small-img-col">
                  <img
                    src={`http://localhost/doan/public/images/product/${item.image}`}
                    width="100%"
                    className="small-img"
                    alt={`Product Thumbnail ${index + 1}`}
                    onClick={() => handleSmallImageClick(item.image)}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="single-pro-details">
            <h4>{product.name}</h4>
            <h6><Link to={`/product-brand/${product.brand_id}`}><img src={urlImage + 'brand/' + brands?.find(brand => brand.id === product.brand_id)?.image} alt="" style={{ width: "80px", height: "80px" }} /></Link></h6>
              <h2>{product.price} ₫</h2>
        
            <input type="number" value={qty} onChange={(e) => setQty(parseInt(e.target.value))} />
            <button className="normal" onClick={handleClickCart}>Thêm vào giỏ hàng</button>
            <h4>Mô tả chi tiết</h4>
            <span>{product.description}</span>
            <ul className="product-info-feature">
              {feature.map((item, index) => (
                <li key={index}>
                  <div className="icon">
                    <img
                      src={require(`../../../assets/img/features/${item.image}.png`)}
                      data-amsrc=""
                      alt={item.caption}
                      data-loaded="true"
                    />
                  </div>
                  <div className="text">
                    <strong>{item.caption}</strong>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="additional-attributes-wrapper table-wrapper">
              <div className="table-caption">Đặc điểm nổi bật</div>
            </div>
          </div>


        </section>
        <div className="section-p1">
          <section className="product1" >
            <h2>Sản phẩm liên quan</h2>
            <p>Đây có thể là sản phẩm bạn quan tâm đến</p>
            <div className="pro-container">
              {products.map(function (product, index) {
                const brand = brands.find(brand => brand.id === product.brand_id);
                const brandName = brand ? brand.name : 'Unknown Brand';
                return (
                  <Link className="pro" to={"/chi-tiet-san-pham/" + product.slug + "/" + product.category_id} key={index}>
                    <img src={urlImage + 'product/' + product.image} alt="" />
                    <div className="des">
                      <span>{brandName}</span>
                      <h5>{product.name}</h5>
                      <div className="star">
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                        <i className="fas fa-star" />
                      </div>
                      <h4>{formatNumberWithCommas(product.price)}</h4>
                    </div>
                  </Link>
                )
              })}
            </div>

          </section>
        </div>
        <section className="newsletter section-p1 section-m1" >
          <div className="newstext">
            <h4>Sign Up For Newsletters</h4>
            <p>Get E-Mail updates about our latest shop and <span>special offers</span></p>
          </div>
          <div className="from">
            <input type="text" placeholder="Your email address" />
            <button className="normal">Sign Up</button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProductDetail;