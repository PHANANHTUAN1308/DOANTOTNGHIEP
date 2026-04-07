import Home from "../layouts/user/Home";
import Contact from "../pages/frontend/contact/Contact";
import About from "../pages/frontend/about/About";
import Blog from "../pages/frontend/blog/Blog";
import Cart from "../pages/frontend/cart/Cart";
import Filter from "../pages/frontend/test/Form";
import ProductTest from "../pages/frontend/test/ProductTest";
import Login from "../pages/frontend/login/Login";
import Register from "../pages/frontend/login/Register";
import ProductDetail from "../pages/frontend/product/ProductDetail";
import Profile from "../pages/frontend/profile/Profile";
import Sidebar from "../pages/frontend/category/Sidebar";
import Contentblog from "../pages/frontend/blog/Contentblog";
import ProfileUpdate from "../pages/frontend/profile/Update";
import ProductCategory from "../pages/frontend/product/ProductCategory";
import ProductBrand from "../pages/frontend/product/ProductBrand";
import Thankyou from "../pages/frontend/cart/Thankyou";
import ProfilePassword from "../pages/frontend/profile/Password";
import Orderdetail from "../pages/frontend/profile/Orderdetail";
const RouterPublic=[
    {path: '/', component:Home},
    {path: '/blog', component:Blog},
    {path: '/about', component:About},
    {path: '/contact', component:Contact},
    {path: '/cart', component:Cart},
    {path: '/login', component:Login},
    {path: '/register', component:Register},
    {path: '/chi-tiet-san-pham/:slug/:category_id', component:ProductDetail},
    {path: '/bai-viet/:slug', component:Contentblog},
    {path: '/filter', component:Filter},
    {path: '/thankyou', component:Thankyou},
    {path: '/profile', component:Profile},
    {path: '/profile-update/:id', component:ProfileUpdate},
    {path: '/sidebar', component:Sidebar},
    {path: '/product-category/:category_id', component:ProductCategory},
    {path: '/product-brand/:brand_id', component:ProductBrand},
    {path: '/product-test', component:ProductTest},
    {path: '/profile-password/:id', component:ProfilePassword},
    {path: '/order-detail/:id', component:Orderdetail},
];
export default RouterPublic;