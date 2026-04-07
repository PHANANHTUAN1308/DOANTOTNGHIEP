
import Dashboard from "../page/dashboard/dashboard";
import Order from "../page/order/order";
import OrderdetailShow from "../page/order/orderdetail";
import Product from "../page/product/product";
import Brand from "../page/brand/brand";
import ProductCreate from "../page/product/productCreate";
import ProductUpdate from "../page/product/productUpdate";
import User from "../page/user/user";
import BrandCreate from "../page/brand/brandCreate";
import Category from "../page/category/category";
import CategoryCreate from "../page/category/categoryCreate";
import CategoryUpdate from "../page/category/categoryUpdate";
import BrandUpdate from "../page/brand/brandUpdate";
import UserCreate from "../page/user/userCreate";
import UserUpdate from "../page/user/userUpdate";
import ProductShow from "../page/product/productShow";
import MenuCreate from "../page/menu/menuCreate";
import MenuUpdate from "../page/menu/menuUpdate";
import MenuShow from "../page/menu/menuShow";
import Menu from "../page/menu/menu";
import Register from "../page/login/register";
import LoginPage from "../page/login/login";
import Contact from "../page/contact/contact";
import ContactShow from "../page/contact/contactShow";
import Topic from "../page/topic/topic";
import Slider from "../page/slider/slide";
import SliderCreate from "../page/slider/slideCreate";
import SliderUpdate from "../page/slider/slideUpdate";
import Post from "../page/post/post";
import PostCreate from "../page/post/postCreate";
import VerifyEmail from "../components/VerifyEmail";
import TopicCreate from "../page/topic/topicCreate";
import TopicUpdate from "../page/topic/topicUpdate";
import PostUpdate from "../page/post/postUpdate";
import Storage from "../page/storage/storage";
import StorageCreate from "../page/storage/storageCreate"
import SaleCreate from "../page/productsale/SaleCreate";
import Sale from "../page/productsale/sale";
const RouterPrivate = [
    { path: '/admin', component:Dashboard},
    { path: '/admin/product', component:Product},
    { path: '/admin/order', component:Order},
    { path: '/admin/user', component:User},
    { path: '/admin/brand', component:Brand},
    { path: '/admin/category', component:Category},
    { path: '/admin/menu', component:Menu},
    { path: '/admin/post', component: Post },
    { path: '/admin/contact', component: Contact },
    { path: '/admin/slider', component: Slider },
    { path: '/admin/topic', component: Topic },
    { path: '/admin/storage', component: Storage},


    { path: '/admin/category/create', component: CategoryCreate },
    { path: '/admin/category/update/:id', component: CategoryUpdate },
    // /*----------------------------------------------------*/
    { path: '/admin/brand/create', component: BrandCreate },
    { path: '/admin/brand/update/:id', component: BrandUpdate },
    // /*----------------------------------------------------*/
        // /*----------------------------------------------------*/
    { path: '/admin/user/create', component: UserCreate },
    { path: '/admin/user/update/:id', component: UserUpdate },
    // /*----------------------------------------------------*/

    { path: '/admin/contact/show/:id', component: ContactShow },
    // /*----------------------------------------------------*/
    { path: '/admin/product/create', component: ProductCreate },
    { path: '/admin/product/update/:id', component: ProductUpdate },
    { path: '/admin/product/show/:id', component: ProductShow },
    // /*---------------------------------------------------------*/
    { path: '/admin/menu/create', component: MenuCreate },
    { path: '/admin/menu/update/:id', component: MenuUpdate },
    { path: '/admin/menu/show/:id', component: MenuShow },
    // /*---------------------------------------------------------*/

    { path: '/admin/slider/create', component: SliderCreate },
    { path: '/admin/slider/update/:id', component: SliderUpdate },
    // /*---------------------------------------------------------*/

    { path: '/admin/topic/create', component: TopicCreate },
    { path: '/admin/topic/update/:id', component: TopicUpdate },
    // /*---------------------------------------------------------*/
    
    { path: '/admin/post/create', component: PostCreate },
    { path: '/admin/post/update/:id', component: PostUpdate },

    { path: '/admin/storage/create', component: StorageCreate},
    // /*---------------------------------------------------------*/
    { path: '/admin/order/show/:id', component: OrderdetailShow },
    { path: '/registeradmin', component: Register },
    { path: '/loginadmin', component: LoginPage },
    { path:"/verify-email/", component:VerifyEmail},

    { path: '/admin/sale/create', component: SaleCreate },
    { path: "/admin/sale", component:Sale}
];
export default RouterPrivate;