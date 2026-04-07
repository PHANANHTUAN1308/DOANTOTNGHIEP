

import PermMediaIcon from '@mui/icons-material/PermMedia';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import HomeIcon from '@mui/icons-material/Home';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import ListAltIcon from '@mui/icons-material/ListAlt';
import EmailIcon from '@mui/icons-material/Email';
import ArticleIcon from '@mui/icons-material/Article';
import TopicIcon from '@mui/icons-material/Topic';
import ViewCarouselIcon from '@mui/icons-material/ViewCarousel';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import { Widgets } from '@mui/icons-material';

export const sidebar = [
  {
    icon: HomeIcon,
    heading: "Trang Chủ",
    path: "/admin",
  },
  {
    icon: BrandingWatermarkIcon,
    heading: "Thương Hiệu",
    path: "/admin/brand",
  },
  {
    icon: ListAltIcon,
    heading: "Danh Mục",
    path: "/admin/category",
  },
  {
    icon: BookmarkBorderIcon,
    heading: "Đơn Hàng",
    path: "/admin/order",
  },
  
  {
    icon: Inventory2Icon,
    heading: 'Sản Phẩm',
    path: "/admin/product",
  },
  {
    icon: ViewCarouselIcon,
    heading: "Trang Bìa",
    path: "/admin/slider",
  },
  {
    icon: PermMediaIcon,
    heading: "Quảng Cáo",
    path: "/admin/coupons",
  },
  {
    icon: WarehouseIcon,
    heading: "Kho",
    path: "/admin/storage",
  },
  {icon: AccountBoxIcon,
    heading: "Khách Hàng",
    path: "/admin/user",
  },
  {
    icon: Widgets,
    heading: 'Điều Hướng Trang',
    path: "/admin/menu",
  },
  {
    icon: EmailIcon,
    heading: "Liên Hệ",
    path: "/admin/contact",
  },
  {
    icon: ArticleIcon,
    heading: "Bài Viết",
    path: "/admin/post",
  },
  {
    icon: TopicIcon,
    heading: 'Chủ Đề',
    path: "/admin/topic",
  },
];
