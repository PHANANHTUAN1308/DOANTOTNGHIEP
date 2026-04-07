-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 01, 2024 at 03:54 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `doan`
--

-- --------------------------------------------------------

--
-- Table structure for table `db_brand`
--

CREATE TABLE `db_brand` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(1000) NOT NULL,
  `slug` varchar(1000) NOT NULL,
  `image` varchar(1000) DEFAULT NULL,
  `description` varchar(1000) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_brand`
--

INSERT INTO `db_brand` (`id`, `name`, `slug`, `image`, `description`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(1, 'Owen', '', 'owen.png', 'thương hiệu Việt', '2024-05-20 22:29:03', '2024-05-20 22:29:03', 1, NULL, 1),
(2, 'Biluxury', '', 'biluxury.png', 'Thương hiệu nhượng quyền', '2024-05-20 22:29:54', '2024-05-20 22:29:54', 1, NULL, 1),
(3, '4MEN', '4men', '4men.png', 'Thương hiệu Việt', '2024-05-20 22:34:02', '2024-06-03 23:49:32', 1, 1, 1),
(4, 'Merriman', '', 'merriman.png', 'Thương hiệu Việt', '2024-05-20 22:34:02', NULL, 1, NULL, 1),
(5, 'Calvin Klein', 'Thương hiệu Việt', 'calvin-klein.png', '', '2024-05-20 22:34:02', NULL, 1, NULL, 1),
(6, 'ARISTINO', 'aristino', 'aristino.jpg', 'ARISTINO', '2024-05-28 00:59:30', '2024-05-28 00:59:30', 1, NULL, 1),
(7, 'Yame', 'yame', 'yame.jpg', 'Thương hiệu quần áo đến từ Yame', '2024-06-05 19:28:09', '2024-06-05 19:28:09', 1, NULL, 1),
(8, 'Gucci', 'gucci', 'gucci.jpg', 'Thương hiệu đến từ Gucci', '2024-06-05 23:03:30', '2024-06-05 23:03:30', 1, NULL, 1),
(9, 'Việt Tiến', 'viet-tien', 'viet-tien.jpg', 'Sản phẩm đến từ Việt Nam', '2024-06-05 23:05:16', '2024-06-05 23:05:16', 1, NULL, 1),
(10, 'Coolmate', 'coolmate', 'coolmate.png', 'Sản phẩm đến từ thương hiệu Coolmate', '2024-06-05 23:07:32', '2024-06-05 23:07:32', 1, NULL, 1),
(11, 'HERMES', 'hermes', 'hermes.jpg', 'Thương hiệu đến từ Pháp', '2024-06-13 19:50:16', '2024-06-13 19:50:16', 1, NULL, 1),
(12, 'LOUIS VUITTON', 'louis-vuitton', 'louis-vuitton.png', 'Thương hiệu đến từ Pháp', '2024-06-13 20:24:44', '2024-06-13 20:24:44', 1, NULL, 1),
(13, 'VERSACE', 'versace', 'versace.jpg', 'Thương hiệu đến từ Ý', '2024-06-13 20:44:08', '2024-06-13 20:51:52', 1, 1, 1),
(14, 'Routine', 'routine', 'routine.png', 'routine', '2024-06-14 01:02:30', '2024-06-14 01:02:30', 1, NULL, 1),
(17, 'Casio', 'casio', 'casio.png', 'thương hiệu bán chủ yếu là đồng hồ và máy tính bỏ túi', '2024-06-23 04:31:49', '2024-06-23 04:31:49', 1, NULL, 1),
(18, 'Dior', 'dior', 'dior.png', 'Thương hiệu chuyên về nước hoa', '2024-06-23 05:07:12', '2024-06-23 05:12:56', 1, 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_category`
--

CREATE TABLE `db_category` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(1000) NOT NULL,
  `slug` varchar(1000) NOT NULL,
  `description` varchar(1000) NOT NULL,
  `parent_id` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_category`
--

INSERT INTO `db_category` (`id`, `name`, `slug`, `description`, `parent_id`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(1, 'Áo', '', 'Trang phục', 0, NULL, NULL, 1, NULL, 1),
(2, 'Quần', '', 'Trang phục', 0, NULL, NULL, 1, NULL, 1),
(4, 'Vest', 'vest', 'Vest', 0, '2024-05-28 00:45:47', '2024-05-28 00:45:47', 1, NULL, 1),
(8, 'Quần jean', 'quan-jean', 'quan-jean', 2, '2024-06-04 04:43:22', '2024-06-14 00:57:50', 1, 1, 1),
(9, 'Áo thun', 'ao-thun', 'Áo thun', 1, '2024-06-05 19:30:19', '2024-06-05 19:30:19', 1, NULL, 1),
(11, 'Áo sơ mi', 'ao-so-mi', 'ao-so-mi', 1, '2024-06-11 20:51:19', '2024-06-11 20:51:19', 1, NULL, 1),
(12, 'Thắt lưng', 'that-lung', 'Belt', 0, '2024-06-13 19:47:41', '2024-06-13 19:47:41', 1, NULL, 1),
(13, 'Áo hoodie', 'ao-hoodie', 'Áo Hoodie là kiểu áo có form rộng, độ dài ngang đến hông hoặc dài hơn, có mũ trùm, đi kèm cùng dây rút để giữ ấm cho phần đầu.', 1, '2024-06-13 23:49:02', '2024-06-13 23:49:02', 1, NULL, 1),
(14, 'Quần lót', 'quan-lot', 'Underwear', 2, '2024-06-14 01:09:01', '2024-06-14 01:09:01', 1, NULL, 1),
(125, 'Đồng hồ', 'dong-ho', 'dong-ho', 0, '2024-06-23 04:24:09', '2024-06-23 04:24:09', 1, NULL, 1),
(126, 'Đồng hồ điện tử', 'dong-ho-dien-tu', 'Danh mục của đồng hồ', 125, '2024-06-23 04:32:55', '2024-06-23 04:32:55', 1, NULL, 1),
(127, 'Nước hoa', 'nuoc-hoa', 'Thứ tạo nên sự hấp dẫn của phái nam', 0, '2024-06-23 05:08:40', '2024-06-23 05:08:40', 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_contact`
--

CREATE TABLE `db_contact` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `content` mediumtext NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_contact`
--

INSERT INTO `db_contact` (`id`, `name`, `email`, `phone`, `title`, `content`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(2, 'Le Tan Cuong', 'letancuong2706@gmail.com', '0909333666', 'Nhan xet', 'Nhan xet shop', '2024-06-16 19:12:03', '2024-06-29 20:35:25', 1, 1, 1),
(3, 'le tan cuong', 'letancuong2706@gmail.com', '0909555999', 'tt', 'tt', '2024-06-19 19:01:00', '2024-06-19 19:01:27', 1, NULL, 1),
(4, '123', 'cloudu264@gmail.com', '0909555333', 'ewqe', 'qweqwe', '2024-06-25 00:57:42', '2024-06-29 01:09:21', 1, NULL, 1),
(5, 'le tan cuong', 'letancuong2706@gmail.com', '0395557788', 'Gop y', 'Gop y san pham', '2024-06-29 21:11:32', '2024-06-29 21:11:32', 1, NULL, 0);

-- --------------------------------------------------------

--
-- Table structure for table `db_coupons`
--

CREATE TABLE `db_coupons` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(255) NOT NULL,
  `discount` decimal(10,2) NOT NULL,
  `start_date` datetime NOT NULL,
  `end_date` datetime NOT NULL,
  `conditions` text DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `related_products` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`related_products`)),
  `quantity` int(11) NOT NULL DEFAULT 0,
  `status` tinyint(4) NOT NULL DEFAULT 1,
  `source` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `db_imagesproduct`
--

CREATE TABLE `db_imagesproduct` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` int(10) UNSIGNED NOT NULL,
  `image` varchar(1000) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_imagesproduct`
--

INSERT INTO `db_imagesproduct` (`id`, `product_id`, `image`, `created_at`, `updated_at`) VALUES
(65, 15, 'ao-thun-polo-nam-aristino_1.jpg', '2024-05-24 01:13:41', '2024-05-24 01:13:41'),
(66, 15, 'ao-thun-polo-nam-aristino_2.jpg', '2024-05-24 01:13:41', '2024-05-24 01:13:41'),
(67, 15, 'ao-thun-polo-nam-aristino_3.jpg', '2024-05-24 01:13:41', '2024-05-24 01:13:41'),
(68, 15, 'ao-thun-polo-nam-aristino_4.jpg', '2024-05-24 01:13:41', '2024-05-24 01:13:41'),
(69, 18, 'bo-com-le-aristino-business-1su0020z-mau-xanh-tim-than-18-solid_1.jpg', '2024-05-28 00:50:33', '2024-05-28 00:50:33'),
(70, 18, 'bo-com-le-aristino-business-1su0020z-mau-xanh-tim-than-18-solid_2.jpg', '2024-05-28 00:50:33', '2024-05-28 00:50:33'),
(71, 18, 'bo-com-le-aristino-business-1su0020z-mau-xanh-tim-than-18-solid_3.jpg', '2024-05-28 00:50:33', '2024-05-28 00:50:33'),
(72, 18, 'bo-com-le-aristino-business-1su0020z-mau-xanh-tim-than-18-solid_4.jpg', '2024-05-28 00:50:33', '2024-05-28 00:50:33'),
(73, 19, 'bo-com-le-aristino-asum0103-bst-mini-mau-nau_1.png', '2024-05-28 01:06:45', '2024-05-28 01:06:45'),
(74, 19, 'bo-com-le-aristino-asum0103-bst-mini-mau-nau_2.png', '2024-05-28 01:06:45', '2024-05-28 01:06:45'),
(75, 19, 'bo-com-le-aristino-asum0103-bst-mini-mau-nau_3.png', '2024-05-28 01:06:45', '2024-05-28 01:06:45'),
(76, 19, 'bo-com-le-aristino-asum0103-bst-mini-mau-nau_4.png', '2024-05-28 01:06:45', '2024-05-28 01:06:45'),
(77, 14, 'ao-thun-da-den_1.jpg', '2024-05-31 00:46:58', '2024-05-31 00:46:58'),
(78, 21, 'linen-blend-pull-on-shorts_1.webp', '2024-06-13 19:18:12', '2024-06-13 19:18:12'),
(79, 21, 'linen-blend-pull-on-shorts_2.webp', '2024-06-13 19:18:12', '2024-06-13 19:18:12'),
(80, 21, 'linen-blend-pull-on-shorts_3.webp', '2024-06-13 19:18:12', '2024-06-13 19:18:12'),
(81, 21, 'linen-blend-pull-on-shorts_4.webp', '2024-06-13 19:18:12', '2024-06-13 19:18:12'),
(82, 22, 'h-belt-buckle-reversible-leather-strap-32-mm_1.webp', '2024-06-13 19:52:21', '2024-06-13 19:52:21'),
(83, 22, 'h-belt-buckle-reversible-leather-strap-32-mm_2.webp', '2024-06-13 19:52:21', '2024-06-13 19:52:21'),
(84, 22, 'h-belt-buckle-reversible-leather-strap-32-mm_3.webp', '2024-06-13 19:52:21', '2024-06-13 19:52:21'),
(85, 22, 'h-belt-buckle-reversible-leather-strap-32-mm_4.webp', '2024-06-13 19:52:21', '2024-06-13 19:52:21'),
(86, 23, 'h-belt-buckle-reversible-leather-strap-32-mm_1.webp', '2024-06-13 19:55:57', '2024-06-13 19:55:57'),
(87, 23, 'h-belt-buckle-reversible-leather-strap-32-mm_2.webp', '2024-06-13 19:55:57', '2024-06-13 19:55:57'),
(88, 23, 'h-belt-buckle-reversible-leather-strap-32-mm_3.webp', '2024-06-13 19:55:57', '2024-06-13 19:55:57'),
(89, 23, 'h-belt-buckle-reversible-leather-strap-32-mm_4.webp', '2024-06-13 19:55:57', '2024-06-13 19:55:57'),
(90, 24, 'tete-de-cheval-belt-buckle-reversible-leather-strap-38-mm_1.webp', '2024-06-13 20:12:22', '2024-06-13 20:12:22'),
(91, 24, 'tete-de-cheval-belt-buckle-reversible-leather-strap-38-mm_2.webp', '2024-06-13 20:12:22', '2024-06-13 20:12:22'),
(92, 25, 'ithaque-belt-buckle-reversible-leather-strap-38-mm_1.webp', '2024-06-13 20:15:43', '2024-06-13 20:15:43'),
(93, 25, 'ithaque-belt-buckle-reversible-leather-strap-38-mm_2.webp', '2024-06-13 20:15:43', '2024-06-13 20:15:43'),
(94, 25, 'ithaque-belt-buckle-reversible-leather-strap-38-mm_3.webp', '2024-06-13 20:15:43', '2024-06-13 20:15:43'),
(95, 25, 'ithaque-belt-buckle-reversible-leather-strap-38-mm_4.webp', '2024-06-13 20:15:43', '2024-06-13 20:15:43'),
(96, 26, 'neo-clic-30-belt_1.webp', '2024-06-13 20:18:36', '2024-06-13 20:18:36'),
(97, 26, 'neo-clic-30-belt_2.webp', '2024-06-13 20:18:36', '2024-06-13 20:18:36'),
(98, 26, 'neo-clic-30-belt_3.webp', '2024-06-13 20:18:36', '2024-06-13 20:18:36'),
(99, 26, 'neo-clic-30-belt_4.webp', '2024-06-13 20:18:36', '2024-06-13 20:18:36'),
(100, 27, 'that-lung-hai-mat-lv-initiales-40mm_1.jpg', '2024-06-13 20:29:40', '2024-06-13 20:29:40'),
(101, 27, 'that-lung-hai-mat-lv-initiales-40mm_2.jpg', '2024-06-13 20:29:40', '2024-06-13 20:29:40'),
(102, 27, 'that-lung-hai-mat-lv-initiales-40mm_3.jpg', '2024-06-13 20:29:40', '2024-06-13 20:29:40'),
(103, 27, 'that-lung-hai-mat-lv-initiales-40mm_4.jpg', '2024-06-13 20:29:40', '2024-06-13 20:29:40'),
(104, 28, 'that-lung-hai-mat-lv-initiales-40mm_1.jpg', '2024-06-13 20:34:03', '2024-06-13 20:34:03'),
(105, 28, 'that-lung-hai-mat-lv-initiales-40mm_2.jpg', '2024-06-13 20:34:03', '2024-06-13 20:34:03'),
(106, 28, 'that-lung-hai-mat-lv-initiales-40mm_3.png', '2024-06-13 20:34:03', '2024-06-13 20:34:03'),
(107, 28, 'that-lung-hai-mat-lv-initiales-40mm_4.png', '2024-06-13 20:34:03', '2024-06-13 20:34:03'),
(108, 29, 'that-lung-hai-mat-lv-dynasty-40mm_1.jpg', '2024-06-13 20:39:59', '2024-06-13 20:39:59'),
(109, 29, 'that-lung-hai-mat-lv-dynasty-40mm_2.jpg', '2024-06-13 20:39:59', '2024-06-13 20:39:59'),
(110, 29, 'that-lung-hai-mat-lv-dynasty-40mm_3.jpg', '2024-06-13 20:39:59', '2024-06-13 20:39:59'),
(111, 29, 'that-lung-hai-mat-lv-dynasty-40mm_4.png', '2024-06-13 20:39:59', '2024-06-13 20:39:59'),
(112, 30, 'greca-leather-belt-3-cm_1.jpg', '2024-06-13 20:49:16', '2024-06-13 20:49:16'),
(113, 30, 'greca-leather-belt-3-cm_2.jpg', '2024-06-13 20:49:16', '2024-06-13 20:49:16'),
(114, 30, 'greca-leather-belt-3-cm_3.jpg', '2024-06-13 20:49:16', '2024-06-13 20:49:16'),
(115, 30, 'greca-leather-belt-3-cm_4.jpg', '2024-06-13 20:49:16', '2024-06-13 20:49:16'),
(116, 31, 'la-medusa-leather-belt-4-cm_1.jpg', '2024-06-13 20:56:46', '2024-06-13 20:56:46'),
(117, 31, 'la-medusa-leather-belt-4-cm_2.jpg', '2024-06-13 20:56:46', '2024-06-13 20:56:46'),
(118, 31, 'la-medusa-leather-belt-4-cm_3.jpg', '2024-06-13 20:56:46', '2024-06-13 20:56:46'),
(119, 31, 'la-medusa-leather-belt-4-cm_4.jpg', '2024-06-13 20:56:46', '2024-06-13 20:56:46'),
(120, 31, 'la-medusa-leather-belt-4-cm_1.jpg', '2024-06-13 23:45:21', '2024-06-13 23:45:21'),
(121, 32, 'relaxed-fit-standard-logo-hoodie_1.webp', '2024-06-13 23:51:11', '2024-06-13 23:51:11'),
(122, 32, 'relaxed-fit-standard-logo-hoodie_2.webp', '2024-06-13 23:51:11', '2024-06-13 23:51:11'),
(123, 32, 'relaxed-fit-standard-logo-hoodie_3.webp', '2024-06-13 23:51:11', '2024-06-13 23:51:11'),
(124, 32, 'relaxed-fit-standard-logo-hoodie_4.webp', '2024-06-13 23:51:11', '2024-06-13 23:51:11'),
(125, 33, 'modern-sport-hoodie_1.webp', '2024-06-13 23:54:43', '2024-06-13 23:54:43'),
(126, 33, 'modern-sport-hoodie_2.webp', '2024-06-13 23:54:43', '2024-06-13 23:54:43'),
(127, 33, 'modern-sport-hoodie_3.webp', '2024-06-13 23:54:43', '2024-06-13 23:54:43'),
(128, 33, 'modern-sport-hoodie_4.webp', '2024-06-13 23:54:43', '2024-06-13 23:54:43'),
(129, 34, 'run-h-zipped-hooded-sweater_1.webp', '2024-06-14 00:00:58', '2024-06-14 00:00:58'),
(130, 34, 'run-h-zipped-hooded-sweater_2.webp', '2024-06-14 00:00:58', '2024-06-14 00:00:58'),
(131, 34, 'run-h-zipped-hooded-sweater_3.webp', '2024-06-14 00:00:58', '2024-06-14 00:00:58'),
(132, 34, 'run-h-zipped-hooded-sweater_4.webp', '2024-06-14 00:00:58', '2024-06-14 00:00:58'),
(133, 35, 'cashmere-maillon-chaine-dancre-hooded-jacket_1.webp', '2024-06-14 00:04:12', '2024-06-14 00:04:12'),
(134, 35, 'cashmere-maillon-chaine-dancre-hooded-jacket_2.webp', '2024-06-14 00:04:12', '2024-06-14 00:04:12'),
(135, 35, 'cashmere-maillon-chaine-dancre-hooded-jacket_3.webp', '2024-06-14 00:04:12', '2024-06-14 00:04:12'),
(136, 35, 'cashmere-maillon-chaine-dancre-hooded-jacket_4.webp', '2024-06-14 00:04:12', '2024-06-14 00:04:12'),
(137, 36, 'monogram-logo-crewneck-t-shirt_1.webp', '2024-06-14 00:12:55', '2024-06-14 00:12:55'),
(138, 36, 'monogram-logo-crewneck-t-shirt_2.webp', '2024-06-14 00:12:55', '2024-06-14 00:12:55'),
(139, 36, 'monogram-logo-crewneck-t-shirt_3.webp', '2024-06-14 00:12:55', '2024-06-14 00:12:55'),
(140, 36, 'monogram-logo-crewneck-t-shirt_4.webp', '2024-06-14 00:12:55', '2024-06-14 00:12:55'),
(141, 37, 'monogram-logo-crewneck-t-shirt_1.webp', '2024-06-14 00:15:09', '2024-06-14 00:15:09'),
(142, 37, 'monogram-logo-crewneck-t-shirt_2.webp', '2024-06-14 00:15:09', '2024-06-14 00:15:09'),
(143, 37, 'monogram-logo-crewneck-t-shirt_3.webp', '2024-06-14 00:15:09', '2024-06-14 00:15:09'),
(144, 37, 'monogram-logo-crewneck-t-shirt_4.webp', '2024-06-14 00:15:09', '2024-06-14 00:15:09'),
(145, 38, 'standards-floral-collage-graphic-t-shirt_1.webp', '2024-06-14 00:27:57', '2024-06-14 00:27:57'),
(146, 38, 'standards-floral-collage-graphic-t-shirt_2.webp', '2024-06-14 00:27:57', '2024-06-14 00:27:57'),
(147, 38, 'standards-floral-collage-graphic-t-shirt_3.webp', '2024-06-14 00:27:57', '2024-06-14 00:27:57'),
(148, 38, 'standards-floral-collage-graphic-t-shirt_4.webp', '2024-06-14 00:27:57', '2024-06-14 00:27:57'),
(149, 39, 'embroidered-night-flower-classic-crewneck-t-shirt_1.webp', '2024-06-14 00:32:42', '2024-06-14 00:32:42'),
(150, 39, 'embroidered-night-flower-classic-crewneck-t-shirt_2.webp', '2024-06-14 00:32:42', '2024-06-14 00:32:42'),
(151, 39, 'embroidered-night-flower-classic-crewneck-t-shirt_3.webp', '2024-06-14 00:32:42', '2024-06-14 00:32:42'),
(152, 39, 'embroidered-night-flower-classic-crewneck-t-shirt_4.webp', '2024-06-14 00:32:42', '2024-06-14 00:32:42'),
(153, 40, 'cotton-jersey-t-shirt-with-embroidery_1.jpg', '2024-06-14 00:38:11', '2024-06-14 00:38:11'),
(154, 40, 'cotton-jersey-t-shirt-with-embroidery_2.jpg', '2024-06-14 00:38:11', '2024-06-14 00:38:11'),
(155, 40, 'cotton-jersey-t-shirt-with-embroidery_3.jpg', '2024-06-14 00:38:11', '2024-06-14 00:38:11'),
(156, 40, 'cotton-jersey-t-shirt-with-embroidery_4.jpg', '2024-06-14 00:38:11', '2024-06-14 00:38:11'),
(157, 41, 'quan-jean-nam-ong-om-tron-phoi-mau-form-slim_1.webp', '2024-06-14 01:04:23', '2024-06-14 01:04:23'),
(158, 41, 'quan-jean-nam-ong-om-tron-phoi-mau-form-slim_2.webp', '2024-06-14 01:04:23', '2024-06-14 01:04:23'),
(159, 41, 'quan-jean-nam-ong-om-tron-phoi-mau-form-slim_3.webp', '2024-06-14 01:04:23', '2024-06-14 01:04:23'),
(160, 41, 'quan-jean-nam-ong-om-tron-phoi-mau-form-slim_4.webp', '2024-06-14 01:04:23', '2024-06-14 01:04:23'),
(161, 42, 'pride-5-pack-boxer-brief_1.webp', '2024-06-14 01:11:54', '2024-06-14 01:11:54'),
(162, 42, 'pride-5-pack-boxer-brief_2.webp', '2024-06-14 01:11:54', '2024-06-14 01:11:54'),
(163, 42, 'pride-5-pack-boxer-brief_3.webp', '2024-06-14 01:11:54', '2024-06-14 01:11:54'),
(164, 42, 'pride-5-pack-boxer-brief_4.webp', '2024-06-14 01:11:54', '2024-06-14 01:11:54'),
(165, 43, 'pride-jock-strap-brief-trunk-set_1.webp', '2024-06-14 01:14:43', '2024-06-14 01:14:43'),
(166, 43, 'pride-jock-strap-brief-trunk-set_2.webp', '2024-06-14 01:14:43', '2024-06-14 01:14:43'),
(167, 43, 'pride-jock-strap-brief-trunk-set_3.webp', '2024-06-14 01:14:43', '2024-06-14 01:14:43'),
(168, 43, 'pride-jock-strap-brief-trunk-set_4.webp', '2024-06-14 01:14:43', '2024-06-14 01:14:43'),
(169, 44, 'intense-power-micro-3-pack-boxer-brief_1.webp', '2024-06-14 01:19:03', '2024-06-14 01:19:03'),
(170, 44, 'intense-power-micro-3-pack-boxer-brief_2.webp', '2024-06-14 01:19:03', '2024-06-14 01:19:03'),
(171, 44, 'intense-power-micro-3-pack-boxer-brief_3.webp', '2024-06-14 01:19:03', '2024-06-14 01:19:03'),
(172, 44, 'intense-power-micro-3-pack-boxer-brief_4.webp', '2024-06-14 01:19:03', '2024-06-14 01:19:03'),
(173, 45, 'intense-power-micro-3-pack-hip-brief_1.webp', '2024-06-14 01:25:54', '2024-06-14 01:25:54'),
(174, 45, 'intense-power-micro-3-pack-hip-brief_2.webp', '2024-06-14 01:25:54', '2024-06-14 01:25:54'),
(175, 45, 'intense-power-micro-3-pack-hip-brief_3.webp', '2024-06-14 01:25:54', '2024-06-14 01:25:54'),
(176, 45, 'intense-power-micro-3-pack-hip-brief_4.webp', '2024-06-14 01:25:54', '2024-06-14 01:25:54'),
(177, 46, 'rayure-overshirt_1.webp', '2024-06-14 01:34:07', '2024-06-14 01:34:07'),
(178, 46, 'rayure-overshirt_2.webp', '2024-06-14 01:34:07', '2024-06-14 01:34:07'),
(179, 46, 'rayure-overshirt_3.webp', '2024-06-14 01:34:07', '2024-06-14 01:34:07'),
(180, 46, 'rayure-overshirt_4.webp', '2024-06-14 01:34:07', '2024-06-14 01:34:07'),
(181, 47, 'short-sleeve-sporty-fit-shirt_1.webp', '2024-06-14 01:37:00', '2024-06-14 01:37:00'),
(182, 47, 'short-sleeve-sporty-fit-shirt_2.webp', '2024-06-14 01:37:00', '2024-06-14 01:37:00'),
(183, 47, 'short-sleeve-sporty-fit-shirt_3.webp', '2024-06-14 01:37:00', '2024-06-14 01:37:00'),
(184, 47, 'short-sleeve-sporty-fit-shirt_4.webp', '2024-06-14 01:37:00', '2024-06-14 01:37:00'),
(185, 48, 'slim-stretch-shirt_1.webp', '2024-06-14 01:40:44', '2024-06-14 01:40:44'),
(186, 48, 'slim-stretch-shirt_2.webp', '2024-06-14 01:40:44', '2024-06-14 01:40:44'),
(187, 48, 'slim-stretch-shirt_3.webp', '2024-06-14 01:40:44', '2024-06-14 01:40:44'),
(188, 48, 'slim-stretch-shirt_4.webp', '2024-06-14 01:40:44', '2024-06-14 01:40:44'),
(189, 49, 'stretch-cotton-slim-fit-thin-stripe-button-down-shirt_1.webp', '2024-06-14 01:43:06', '2024-06-14 01:43:06'),
(190, 49, 'stretch-cotton-slim-fit-thin-stripe-button-down-shirt_2.webp', '2024-06-14 01:43:06', '2024-06-14 01:43:06'),
(191, 49, 'stretch-cotton-slim-fit-thin-stripe-button-down-shirt_3.webp', '2024-06-14 01:43:06', '2024-06-14 01:43:06'),
(192, 49, 'stretch-cotton-slim-fit-thin-stripe-button-down-shirt_4.webp', '2024-06-14 01:43:06', '2024-06-14 01:43:06'),
(193, 50, '213123ttt_1.jpg', '2024-06-16 18:55:12', '2024-06-16 18:55:12'),
(194, 50, '213123ttt_2.jpg', '2024-06-16 18:55:12', '2024-06-16 18:55:12'),
(195, 51, 'casio-mts-100d-2a_1.webp', '2024-06-23 04:36:43', '2024-06-23 04:36:43'),
(196, 51, 'casio-mts-100d-2a_2.webp', '2024-06-23 04:36:43', '2024-06-23 04:36:43'),
(197, 51, 'casio-mts-100d-2a_3.webp', '2024-06-23 04:36:43', '2024-06-23 04:36:43'),
(198, 51, 'casio-mts-100d-2a_4.webp', '2024-06-23 04:36:43', '2024-06-23 04:36:43'),
(199, 52, 'casio-mts-100d-2a_1.webp', '2024-06-23 04:39:11', '2024-06-23 04:39:11'),
(200, 52, 'casio-mts-100d-2a_2.webp', '2024-06-23 04:39:11', '2024-06-23 04:39:11'),
(201, 52, 'casio-mts-100d-2a_3.webp', '2024-06-23 04:39:11', '2024-06-23 04:39:11'),
(202, 52, 'casio-mts-100d-2a_4.webp', '2024-06-23 04:39:11', '2024-06-23 04:39:11'),
(203, 53, 'casio-amw-880-1a_1.webp', '2024-06-23 04:43:26', '2024-06-23 04:43:26'),
(204, 53, 'casio-amw-880-1a_2.webp', '2024-06-23 04:43:26', '2024-06-23 04:43:26'),
(205, 53, 'casio-amw-880-1a_3.webp', '2024-06-23 04:43:26', '2024-06-23 04:43:26'),
(206, 53, 'casio-amw-880-1a_4.webp', '2024-06-23 04:43:26', '2024-06-23 04:43:26'),
(207, 54, 'casio-aq-230ga-9d_1.webp', '2024-06-23 04:46:50', '2024-06-23 04:46:50'),
(208, 54, 'casio-aq-230ga-9d_2.webp', '2024-06-23 04:46:50', '2024-06-23 04:46:50'),
(209, 54, 'casio-aq-230ga-9d_3.webp', '2024-06-23 04:46:50', '2024-06-23 04:46:50'),
(210, 54, 'casio-aq-230ga-9d_4.webp', '2024-06-23 04:46:50', '2024-06-23 04:46:50'),
(211, 55, 'casio-mtp-1374d-2a_1.webp', '2024-06-23 04:49:57', '2024-06-23 04:49:57'),
(212, 55, 'casio-mtp-1374d-2a_2.webp', '2024-06-23 04:49:57', '2024-06-23 04:49:57'),
(213, 55, 'casio-mtp-1374d-2a_3.webp', '2024-06-23 04:49:57', '2024-06-23 04:49:57'),
(214, 55, 'casio-mtp-1374d-2a_4.webp', '2024-06-23 04:49:57', '2024-06-23 04:49:57'),
(215, 56, 'casio-edifice-efr-526l-1a_1.webp', '2024-06-23 04:52:14', '2024-06-23 04:52:14'),
(216, 56, 'casio-edifice-efr-526l-1a_2.webp', '2024-06-23 04:52:14', '2024-06-23 04:52:14'),
(217, 56, 'casio-edifice-efr-526l-1a_3.webp', '2024-06-23 04:52:14', '2024-06-23 04:52:14'),
(218, 56, 'casio-edifice-efr-526l-1a_4.webp', '2024-06-23 04:52:14', '2024-06-23 04:52:14'),
(219, 57, 'casio-edifice-efr-s108d-1a_1.webp', '2024-06-23 04:54:25', '2024-06-23 04:54:25'),
(220, 57, 'casio-edifice-efr-s108d-1a_2.webp', '2024-06-23 04:54:25', '2024-06-23 04:54:25'),
(221, 57, 'casio-edifice-efr-s108d-1a_3.webp', '2024-06-23 04:54:25', '2024-06-23 04:54:25'),
(222, 58, 'casio-edifice-ecb-s100d-1a_1.webp', '2024-06-23 04:57:13', '2024-06-23 04:57:13'),
(223, 58, 'casio-edifice-ecb-s100d-1a_2.webp', '2024-06-23 04:57:13', '2024-06-23 04:57:13'),
(224, 58, 'casio-edifice-ecb-s100d-1a_3.webp', '2024-06-23 04:57:13', '2024-06-23 04:57:13'),
(225, 58, 'casio-edifice-ecb-s100d-1a_4.webp', '2024-06-23 04:57:13', '2024-06-23 04:57:13'),
(226, 59, 'casio-edifice-eqb-1100ydc-1a_1.webp', '2024-06-23 04:59:40', '2024-06-23 04:59:40'),
(227, 59, 'casio-edifice-eqb-1100ydc-1a_2.webp', '2024-06-23 04:59:40', '2024-06-23 04:59:40'),
(228, 59, 'casio-edifice-eqb-1100ydc-1a_3.webp', '2024-06-23 04:59:40', '2024-06-23 04:59:40'),
(229, 60, 'sauvage-elixir_1.jpg', '2024-06-23 05:11:30', '2024-06-23 05:11:30'),
(230, 61, 'defy-parfum_1.webp', '2024-06-23 05:18:48', '2024-06-23 05:18:48'),
(231, 61, 'defy-parfum_2.webp', '2024-06-23 05:18:48', '2024-06-23 05:18:48'),
(232, 62, 'defy-eau-de-toilette_1.webp', '2024-06-23 05:21:10', '2024-06-23 05:21:10'),
(233, 62, 'defy-eau-de-toilette_2.webp', '2024-06-23 05:21:10', '2024-06-23 05:21:10'),
(234, 62, 'defy-eau-de-toilette_3.webp', '2024-06-23 05:21:10', '2024-06-23 05:21:10'),
(235, 63, 'eternity-aromatic-essence-for-men-gift-set_1.webp', '2024-06-23 05:23:02', '2024-06-23 05:23:02'),
(236, 63, 'eternity-aromatic-essence-for-men-gift-set_2.webp', '2024-06-23 05:23:02', '2024-06-23 05:23:02'),
(237, 64, 'eternity-for-men-eau-de-toilette-gift-set_1.webp', '2024-06-23 05:26:34', '2024-06-23 05:26:34'),
(238, 64, 'eternity-for-men-eau-de-toilette-gift-set_2.webp', '2024-06-23 05:26:34', '2024-06-23 05:26:34'),
(239, 65, 'voyage-dhermes-parfum_1.webp', '2024-06-23 05:29:56', '2024-06-23 05:29:56'),
(240, 65, 'voyage-dhermes-parfum_2.webp', '2024-06-23 05:29:56', '2024-06-23 05:29:56'),
(241, 65, 'voyage-dhermes-parfum_3.webp', '2024-06-23 05:29:56', '2024-06-23 05:29:56'),
(242, 66, 'terre-dhermes-eau-de-toilette_1.webp', '2024-06-23 05:35:03', '2024-06-23 05:35:03'),
(243, 66, 'terre-dhermes-eau-de-toilette_2.webp', '2024-06-23 05:35:03', '2024-06-23 05:35:03'),
(244, 66, 'terre-dhermes-eau-de-toilette_3.webp', '2024-06-23 05:35:03', '2024-06-23 05:35:03'),
(245, 66, 'terre-dhermes-eau-de-toilette_4.webp', '2024-06-23 05:35:03', '2024-06-23 05:35:03'),
(246, 67, 'h24-eau-de-toilette_1.webp', '2024-06-23 05:36:32', '2024-06-23 05:36:32'),
(247, 67, 'h24-eau-de-toilette_2.webp', '2024-06-23 05:36:32', '2024-06-23 05:36:32'),
(248, 67, 'h24-eau-de-toilette_3.webp', '2024-06-23 05:36:32', '2024-06-23 05:36:32'),
(249, 67, 'h24-eau-de-toilette_4.webp', '2024-06-23 05:36:32', '2024-06-23 05:36:32'),
(250, 68, 'ueqwetest_1.jpg', '2024-06-29 00:52:07', '2024-06-29 00:52:07'),
(251, 68, 'ueqwetest_2.png', '2024-06-29 00:52:07', '2024-06-29 00:52:07'),
(252, 68, 'ueqwetest_3.png', '2024-06-29 00:52:07', '2024-06-29 00:52:07'),
(253, 68, 'ueqwetest_4.png', '2024-06-29 00:52:07', '2024-06-29 00:52:07'),
(254, 69, 'test-giam-gia_1.png', '2024-06-29 01:00:24', '2024-06-29 01:00:24'),
(255, 69, 'test-giam-gia_2.png', '2024-06-29 01:00:24', '2024-06-29 01:00:24'),
(256, 69, 'test-giam-gia_3.png', '2024-06-29 01:00:24', '2024-06-29 01:00:24'),
(257, 69, 'test-giam-gia_4.png', '2024-06-29 01:00:24', '2024-06-29 01:00:24'),
(258, 70, 'testsale-2_1.jpg', '2024-06-29 02:06:15', '2024-06-29 02:06:15'),
(259, 70, 'testsale-2_2.jpg', '2024-06-29 02:06:15', '2024-06-29 02:06:15'),
(260, 70, 'testsale-2_3.jpg', '2024-06-29 02:06:15', '2024-06-29 02:06:15'),
(261, 70, 'testsale-2_4.jpg', '2024-06-29 02:06:15', '2024-06-29 02:06:15'),
(262, 71, 'adsd_1.png', '2024-06-29 20:34:33', '2024-06-29 20:34:33'),
(263, 71, 'adsd_2.png', '2024-06-29 20:34:33', '2024-06-29 20:34:33'),
(264, 71, 'adsd_3.png', '2024-06-29 20:34:33', '2024-06-29 20:34:33'),
(265, 71, 'adsd_4.png', '2024-06-29 20:34:33', '2024-06-29 20:34:33');

-- --------------------------------------------------------

--
-- Table structure for table `db_menu`
--

CREATE TABLE `db_menu` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `link` varchar(255) NOT NULL,
  `table_id` int(10) UNSIGNED NOT NULL,
  `parent_id` int(10) UNSIGNED NOT NULL,
  `content` mediumtext NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_menu`
--

INSERT INTO `db_menu` (`id`, `name`, `link`, `table_id`, `parent_id`, `content`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(1, 'Trang Chủ', '/admin', 2, 0, 'Trang Chủ Admin', NULL, '2024-05-29 16:45:12', 1, 1, 1),
(2, 'Thương Hiệu', '/admin/brand', 2, 0, 'Thương Hiệu Admin', NULL, NULL, 1, NULL, 1),
(3, 'Danh Mục', '/admin/category', 2, 0, 'Danh Mục Admin', NULL, NULL, 1, NULL, 1),
(4, 'Đơn Hàng', '/admin/order', 2, 0, 'Đơn hàng Admin', NULL, NULL, 1, NULL, 1),
(5, 'Khách Hàng', '/admin/user', 2, 0, 'Khách Hàng Admin', NULL, NULL, 1, NULL, 1),
(6, 'Sản Phẩm', '/admin/product', 2, 0, 'Sản Phẩm Admin', NULL, NULL, 1, NULL, 1),
(8, 'Liên Hệ', '/admin/contact', 2, 0, 'Liên Hệ Admin', NULL, NULL, 1, NULL, 1),
(9, 'Điều Hướng Trang', '/admin/menu', 2, 0, 'Trình Đơn Admin', NULL, NULL, 1, NULL, 1),
(10, 'Chủ Đề', '/admin/topic', 2, 0, 'Chủ Đề Admin', NULL, NULL, 1, NULL, 1),
(15, 'Trang Bìa', '/admin/slider', 2, 0, 'Trang Bìa Admin', '2024-06-07 18:33:11', '2024-06-07 18:33:11', 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_notification`
--

CREATE TABLE `db_notification` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `email` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `db_order`
--

CREATE TABLE `db_order` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `name_user` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `note` varchar(255) DEFAULT NULL,
  `totalprice` float NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_order`
--

INSERT INTO `db_order` (`id`, `user_id`, `name_user`, `name`, `email`, `phone`, `address`, `note`, `totalprice`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(40, 6, 'Le Tan Cuong', 'DH19062024TC07', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', NULL, 6900000, '2024-06-19 04:20:46', NULL, 1, NULL, 1),
(41, 6, 'Le Tan Cuong', 'DH19062024TC08', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', NULL, 8600000, '2024-06-19 04:30:03', NULL, 1, NULL, 1),
(42, 6, 'Le Tan Cuong', 'DH19062024TC09', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', NULL, 5450000, '2024-06-19 04:41:37', NULL, 1, NULL, 1),
(43, 6, 'Le Tan Cuong', 'DH19062024TC10', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Đừng giao hàng vào buổi sáng', 4000000, '2024-06-19 06:38:19', NULL, 1, NULL, 1),
(44, 6, 'Le Tan Cuong', 'DH19062024TC11', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Đừng giao hàng vào buổi sáng', 4000000, '2024-06-19 07:04:33', NULL, 1, NULL, 3),
(45, 6, 'Le Tan Cuong', 'DH19062024TC12', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Thằng này đen', 6600000, '2024-06-19 08:56:29', NULL, 1, NULL, 1),
(46, 6, 'Le Tan Cuong', 'DH19062024TC13', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Thằng này đen', 4450000, '2024-06-19 09:07:24', NULL, 1, NULL, 1),
(48, 6, 'Le Tan Cuong', 'DH19062024TC14', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Đừng giao hàng', 4450000, '2024-06-19 09:10:39', NULL, 1, NULL, 1),
(49, 8, 'Le Tan Cuong', 'DH20062024TC01', 'letancuong2706@gmail.com', '0909777999', 'Phuong Da cao Quan 1', 'áo hàng hiệu', 4400000, '2024-06-19 18:22:28', NULL, 1, NULL, 3),
(50, 9, 'name', 'DH20062024TC02', 'badbee276@gmail.com', 'phone', 'address', 'Thằng này đen', 9450000, '2024-06-19 19:03:36', NULL, 1, NULL, 2),
(51, 9, 'name', 'DH20062024TC03', 'badbee276@gmail.com', 'phone', 'address', 'Thằng này đen', 14150000, '2024-06-20 03:45:57', NULL, 1, NULL, 1),
(53, 6, 'Le Tan Cuong', 'DH27062024TC01', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Thằng hiệp đen', 12700000, '2024-06-27 02:32:46', NULL, 1, NULL, 1),
(55, 6, 'Le Tan Cuong', 'DH29062024TC01', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', NULL, 3000000, '2024-06-29 00:25:16', NULL, 1, NULL, 1),
(57, 6, 'Le Tan Cuong', 'DH29062024TC03', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Giao hang gio hanh chinh', 11800000, '2024-06-29 07:18:37', '2024-06-29 07:25:04', 1, 1, 3),
(58, 10, 'Niga ni', 'DH29062024TC04', 'ongmat225@gmail.com', '0396661111', '25 Tang Nhon Phu A', 'Giao hang gio hanh chinh', 7200000, '2024-06-29 07:31:38', NULL, 1, NULL, 1),
(59, 6, 'Le Tan Cuong', 'DH30062024TC01', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', NULL, 12100000, '2024-06-29 17:53:25', NULL, 1, NULL, 1),
(61, 6, 'Le Tan Cuong', 'DH30062024TC04', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', NULL, 6000000, '2024-06-29 18:10:32', '2024-06-29 20:37:13', 1, 1, 3),
(62, 12, 'name', 'DH30062024TC05', 'badbee276@gmail.com', 'phone', 'address', 'Giao hang gio hanh chinh', 5600000, '2024-06-29 20:40:00', NULL, 1, NULL, 1),
(63, 6, 'Le Tan Cuong', 'DH30062024TC06', 'cloudu264@gmail.com', '0395542706', '20 Tang Nhon Phu TP.Thu Duc', 'Giao hang gio hanh chinh', 9300000, '2024-06-29 21:12:40', NULL, 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_orderdetail`
--

CREATE TABLE `db_orderdetail` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_id` int(10) UNSIGNED NOT NULL,
  `product_id` int(10) UNSIGNED NOT NULL,
  `price` double NOT NULL,
  `discount` double NOT NULL,
  `qty` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_orderdetail`
--

INSERT INTO `db_orderdetail` (`id`, `order_id`, `product_id`, `price`, `discount`, `qty`) VALUES
(107, 40, 47, 3450000, 0, 2),
(108, 41, 37, 1000000, 0, 3),
(109, 41, 38, 1800000, 0, 2),
(110, 41, 40, 1000000, 0, 2),
(111, 42, 47, 3450000, 0, 1),
(112, 42, 48, 2000000, 0, 1),
(113, 43, 48, 2000000, 0, 2),
(114, 44, 49, 2000000, 0, 2),
(115, 45, 43, 1000000, 0, 3),
(116, 45, 38, 1800000, 0, 1),
(117, 45, 44, 1800000, 0, 1),
(118, 46, 47, 3450000, 0, 1),
(119, 46, 43, 1000000, 0, 1),
(120, 48, 47, 3450000, 0, 1),
(121, 48, 37, 1000000, 0, 1),
(122, 49, 39, 1200000, 0, 2),
(123, 49, 42, 1000000, 0, 2),
(124, 50, 35, 7450000, 0, 1),
(125, 50, 40, 1000000, 0, 2),
(126, 51, 46, 7250000, 0, 1),
(127, 51, 47, 3450000, 0, 2),
(128, 52, 60, 3500000, 0, 2),
(129, 53, 47, 3450000, 0, 1),
(130, 53, 46, 7250000, 0, 1),
(131, 53, 49, 2000000, 0, 1),
(133, 55, 37, 1000000, 0, 1),
(134, 55, 49, 2000000, 0, 1),
(135, 56, 69, 1200, 0, 4),
(136, 57, 39, 1200000, 0, 3),
(137, 57, 65, 2600000, 0, 2),
(138, 57, 40, 1000000, 0, 2),
(139, 57, 43, 1000000, 0, 1),
(140, 58, 66, 2400000, 0, 2),
(141, 58, 39, 1200000, 0, 2),
(142, 59, 65, 2600000, 0, 2),
(143, 59, 57, 3450000, 0, 2),
(144, 61, 67, 2000000, 0, 3),
(145, 62, 27, 1800000, 0, 2),
(146, 62, 40, 1000000, 0, 2),
(147, 63, 47, 3450000, 0, 2),
(148, 63, 30, 1200000, 0, 2);

-- --------------------------------------------------------

--
-- Table structure for table `db_post`
--

CREATE TABLE `db_post` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `topic_id` int(10) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `detail` mediumtext NOT NULL,
  `description` varchar(1000) NOT NULL,
  `image` varchar(1000) NOT NULL,
  `type` varchar(100) NOT NULL,
  `metakey` varchar(255) NOT NULL,
  `metadesc` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `db_product`
--

CREATE TABLE `db_product` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `category_id` int(10) UNSIGNED NOT NULL,
  `brand_id` int(10) UNSIGNED NOT NULL,
  `sale` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `name` varchar(1000) NOT NULL,
  `slug` varchar(1000) NOT NULL,
  `price` double NOT NULL,
  `description` varchar(1000) NOT NULL,
  `qty` int(10) UNSIGNED NOT NULL,
  `image` varchar(1000) DEFAULT NULL,
  `detail` mediumtext NOT NULL,
  `metakey` varchar(255) NOT NULL,
  `metadesc` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_product`
--

INSERT INTO `db_product` (`id`, `category_id`, `brand_id`, `sale`, `name`, `slug`, `price`, `description`, `qty`, `image`, `detail`, `metakey`, `metadesc`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(18, 4, 6, 0, 'BỘ COM-LÊ ARISTINO BUSINESS 1SU0020Z MÀU XANH TÍM THAN 18 SOLID', 'bo-com-le-aristino-business-1su0020z-mau-xanh-tim-than-18-solid', 12000000, 'THIẾT KẾ:\r\n- Bộ suit phom Premio phù hợp mọi dáng người, luôn giữ được phần ve áo ổn định ngay cả khi mở cúc, và tạo được phần thắt eo tôn dáng người mặc.\r\n- Áo thiết kế với 2 khuy cài, 4 khuy tay áo cùng màu xanh tím than lịch lãm, đem đến vẻ ngoài thời thượng cho quý ông.\r\n\r\nCHẤT LIỆU:\r\n- 60% Wool len cao cấp, được dệt hoàn toàn từ lông cừu tự nhiên\r\n- 38% Polyester tạo độ sắc nét, bền màu và đứng dáng cho áo\r\n- 2%lycra tăng độ đàn hồi\r\n\r\nMÀU SẮC: Xanh tím than 18 solid', 12, 'bo-com-le-aristino-business-1su0020z-mau-xanh-tim-than-18-solid_1.jpg', 'THIẾT KẾ:\r\n- Bộ suit phom Premio phù hợp mọi dáng người, luôn giữ được phần ve áo ổn định ngay cả khi mở cúc, và tạo được phần thắt eo tôn dáng người mặc.\r\n- Áo thiết kế với 2 khuy cài, 4 khuy tay áo cùng màu xanh tím than lịch lãm, đem đến vẻ ngoài thời thượng cho quý ông.\r\n\r\nCHẤT LIỆU:\r\n- 60% Wool len cao cấp, được dệt hoàn toàn từ lông cừu tự nhiên\r\n- 38% Polyester tạo độ sắc nét, bền màu và đứng dáng cho áo\r\n- 2%lycra tăng độ đàn hồi\r\n\r\nMÀU SẮC: Xanh tím than 18 solid', 'BỘ COM-LÊ ARISTINO BUSINESS 1SU0020Z MÀU XANH TÍM THAN 18 SOLID', 'THIẾT KẾ:\r\n- Bộ suit phom Premio phù hợp mọi dáng người, luôn giữ được phần ve áo ổn định ngay cả khi mở cúc, và tạo được phần thắt eo tôn dáng người mặc.', '2024-05-28 00:48:18', '2024-05-28 00:59:56', 1, 1, 1),
(19, 4, 6, 0, 'BỘ COM-LÊ ARISTINO ASUM0103 BST-MINI MÀU NÂU', 'bo-com-le-aristino-asum0103-bst-mini-mau-nau', 6000000, 'FORM DÁNG: Premio\r\nTHIẾT KẾ:\r\n- Bộ suit ve nhọn mang sắc nâu đồng vàng rực rỡ với sọc kẻ pinstripe xanh navy của Aristino đại diện cho khát khao thành công, sự tự tin và tiêu chuẩn đạt đến sự xuất sắc của mỗi quý ông trong hành trình chinh phục đỉnh cao.\r\n- Hoàn thiện bản phối với áo sơ mi classic họa tiết chữ Vạn in 3D nổi bật, quý ông Aristino lan tỏa khí chất mạnh mẽ, hàm chứa nguồn sống vô tận và sức sống vĩnh hằng từ cội nguồn văn hóa truyền thống của dân tộc.\r\n\r\nCHẤT LIỆU:\r\n- 85% Polyester giúp suit mỏng nhẹ, có độ trơn trượt, màu sắc nét và giữ màu tốt theo thời gian.\r\n- 13% Rayon giúp suit có độ mềm mại, mát mẻ và bay rũ tự nhiên.\r\n- 2% Spandex tạo độ co giãn nhẹ.\r\n\r\nMÀU SẮC: Nâu 21 kẻ\r\nSIZE: M/L/ XL', 22, 'bo-com-le-aristino-asum0103-bst-mini-mau-nau_1.png', 'FORM DÁNG: Premio\r\nTHIẾT KẾ:\r\n- Bộ suit ve nhọn mang sắc nâu đồng vàng rực rỡ với sọc kẻ pinstripe xanh navy của Aristino đại diện cho khát khao thành công, sự tự tin và tiêu chuẩn đạt đến sự xuất sắc của mỗi quý ông trong hành trình chinh phục đỉnh cao.\r\n- Hoàn thiện bản phối với áo sơ mi classic họa tiết chữ Vạn in 3D nổi bật, quý ông Aristino lan tỏa khí chất mạnh mẽ, hàm chứa nguồn sống vô tận và sức sống vĩnh hằng từ cội nguồn văn hóa truyền thống của dân tộc.\r\n\r\nCHẤT LIỆU:\r\n- 85% Polyester giúp suit mỏng nhẹ, có độ trơn trượt, màu sắc nét và giữ màu tốt theo thời gian.\r\n- 13% Rayon giúp suit có độ mềm mại, mát mẻ và bay rũ tự nhiên.\r\n- 2% Spandex tạo độ co giãn nhẹ.\r\n\r\nMÀU SẮC: Nâu 21 kẻ\r\nSIZE: M/L/ XL', 'BỘ COM-LÊ ARISTINO ASUM0103 BST-MINI MÀU NÂU', 'FORM DÁNG: Premio\r\nTHIẾT KẾ:\r\n- Bộ suit ve nhọn mang sắc nâu đồng vàng rực rỡ với sọc kẻ pinstripe xanh navy của Aristino đại diện cho khát khao thành công, sự tự tin và tiêu chuẩn đạt đến sự xuất sắc của mỗi quý ông trong hành trình chinh phục đỉnh cao.', '2024-05-28 01:04:51', '2024-05-28 01:06:45', 1, 1, 1),
(21, 2, 5, 0, 'Linen Blend Pull-On Shorts', 'linen-blend-pull-on-shorts', 1600000, 'Crafted from linen blended with viscose and cotton, these shorts have a soft and lightweight feel. Made with an elastic waistband for easy wear. Cut with a mid rise waist and styled with slip pockets at both sides.', 100, 'linen-blend-pull-on-shorts_1.webp', 'Calvin Klein', 'Calvin Klein', 'Calvin Klein', '2024-06-13 19:18:12', '2024-06-13 19:18:12', 1, NULL, 1),
(23, 12, 11, 0, 'H belt buckle & Reversible leather strap 32 mm', 'h-belt-buckle-reversible-leather-strap-32-mm', 2350000, 'The very first interchangeable buckle was designed by the stylist Catherine Karoly in 1967. It was so successful that people lined up outside the Faubourg store. As a result of its popularity and for practical reasons, salesmen ended up naming it after the draw in which it was stored: the famous No. 5382 draw. Since then, there have been countless reinterpretations of the famous H buckle.', 100, 'h-belt-buckle-reversible-leather-strap-32-mm_1.webp', 'Đến từ thương hiệu nổi tiếng từ Pháp', '#HERMES', '#HERMES', '2024-06-13 19:55:57', '2024-06-13 19:55:57', 1, NULL, 1),
(24, 12, 11, 0, 'Tete de Cheval belt buckle & Reversible leather strap 38 mm', 'tete-de-cheval-belt-buckle-reversible-leather-strap-38-mm', 2500000, 'Belt buckle in palladium-plated metal.\r\nThis horse head outline in polished rounded thread inaugurates new stylized aesthetics.\r\nMade in Switzerland', 100, 'tete-de-cheval-belt-buckle-reversible-leather-strap-38-mm_1.webp', 'Đến từ thương hiệu nổi tiếng ở Pháp , \"HERMES\"', '#HERMES', '#HERMES', '2024-06-13 20:12:22', '2024-06-13 20:12:22', 1, NULL, 1),
(25, 12, 11, 0, 'Ithaque belt buckle & Reversible leather strap 38 mm', 'ithaque-belt-buckle-reversible-leather-strap-38-mm', 2450000, 'Belt buckle in palladium-plated metal.\r\nIthaque is a modern, discreet and elegant buckle.\r\nMade in France', 100, 'ithaque-belt-buckle-reversible-leather-strap-38-mm_1.webp', 'Thương hiệu nổi tiếng đến từ Pháp , \"HERMES\"', '#HERMES', '#HERMES', '2024-06-13 20:15:43', '2024-06-13 20:15:43', 1, NULL, 1),
(26, 12, 11, 0, 'Neo Clic 30 belt', 'neo-clic-30-belt', 2600000, 'Belt in technical strap with brushed stainless steel buckle.\r\nWith an ingenious click fastening system using stainless steel ball bearings, the Neo Clic 30 belt asserts a bold sporty look. It embodies the House\'s values of lightweight and functional design.', 100, 'neo-clic-30-belt_1.webp', 'Thương hiệu nổi tiếng đến từ pháp , \"HERMES\"', '#HERMES', '#HERMES', '2024-06-13 20:18:36', '2024-06-13 20:18:36', 1, NULL, 1),
(27, 12, 12, 0, 'Thắt Lưng Hai Mặt LV Initiales 40MM', 'that-lung-hai-mat-lv-initiales-40mm', 1800000, '100 x 4 cm\r\n(Chiều dài x Chiều rộng)\r\nDây đeo bằng da bê & chất liệu Monogram Canvas\r\n- Khóa bằng kim loại đồng thau phủ Ruthenium màu đậm\r\n- Mặt Khóa hình logo LV Initiales\r\nLưu ý: Vui lòng đọc kỹ hướng dẫn sử dụng', 100, 'that-lung-hai-mat-lv-initiales-40mm_1.jpg', 'Thương hiệu nổi tiếng đến từ Pháp , \"LOUIS VUITTON\"', '#LOUISVUITTON', '#LOUISVUITTON', '2024-06-13 20:29:40', '2024-06-13 20:29:40', 1, NULL, 1),
(29, 12, 12, 0, 'Thắt Lưng Hai Mặt LV Dynasty 40MM', 'that-lung-hai-mat-lv-dynasty-40mm', 3000000, 'Xuất hiện tại buổi trình diễn bộ sưu tập đầu tay của Giám đốc sáng tạo Pharrell Williams, thắt lưng hai mặt LV Dynasty 40mm thể hiện kỹ nghệ chế tác thủ công bậc thầy của nhà mốt Pháp. Một mặt thắt lưng bằng da màu đen và mặt còn lại màu nâu. Điểm nhấn của thiết kế là khóa cài LV Dynasty mới được làm từ kim loại màu vàng ánh kim, điểm xuyết những viên đá Zircon óng ánh được đính thủ công tinh xảo.', 100, 'that-lung-hai-mat-lv-dynasty-40mm_1.jpg', 'Sản phẩm nổi tiếng đến từ thương hiệu LOUIS VUITTON', '#LOUISVUITTON', '#LOUISVUITTON', '2024-06-13 20:39:59', '2024-06-13 20:39:59', 1, NULL, 1),
(30, 12, 13, 0, 'GRECA LEATHER BELT 3 CM', 'greca-leather-belt-3-cm', 1200000, 'This smooth leather belt is accented by a logo-engraved Greca buckle.\r\nGreca buckle\r\nBelt loop\r\nOuter composition: 100% Calf leather\r\nLining: 100% Calf leather', 100, 'greca-leather-belt-3-cm_1.jpg', 'Thương hiệu đến từ thương hiệu VERSACE', '#VERSACE', '#VERSACE', '2024-06-13 20:49:16', '2024-06-13 20:49:16', 1, NULL, 1),
(31, 12, 13, 0, 'LA MEDUSA LEATHER BELT 4 CM', 'la-medusa-leather-belt-4-cm', 1400000, 'Crafted in Italy from supple leather, this belt is embellished with a Medusa buckle.\r\nMedusa buckle\r\nGreca embossing\r\nOutside: 100% Calf leather\r\nLining: 100% Calf leather', 100, 'la-medusa-leather-belt-4-cm_2.jpg', 'Sản phầm đến từ thương hiệu nổi tiếng của Ý , \"VERSACE\"', '#VERSACE', '#VERSACE', '2024-06-13 23:45:21', '2024-06-13 20:56:46', 1, NULL, 1),
(32, 13, 5, 0, 'Relaxed Fit Standard Logo Hoodie', 'relaxed-fit-standard-logo-hoodie', 1200000, 'Reimagined classics, iconic Calvin. Cut from 100% cotton premium weight French terry in the perfect relaxed fit, this hero hoodie is finished with Calvin Klein standard logo embroidery.', 100, 'relaxed-fit-standard-logo-hoodie_1.webp', 'Classic, embroidered logo at front for an iconic design\r\nPlush cotton french terry for super soft, loungewear comfort\r\nRelaxed fit: relaxed through arms, loose fit around body\r\nCrossover hood + long sleeves\r\nKangaroo pocket + ribbed knit trim for a snug fit\r\nAuthentic hand feel\r\nMachine wash\r\n100% cotton\r\nImported\r\nStyle #: 21652310-540\r\nUniversal Style #: 40HP231', '#calvinklein', '#calvinklein', '2024-06-13 23:51:11', NULL, 1, NULL, 1),
(33, 13, 5, 0, 'Modern Sport Hoodie', 'modern-sport-hoodie', 1000000, 'Featuring minimal, solid styling, this hoodie is constructed from moisture-wicking fabric for total comfort and breathability during workouts. Detailed with seaming lines and designed with a kangaroo pocket at the front. Finished with Calvin Klein logo styling at the upper chest.', 100, 'modern-sport-hoodie_1.webp', 'Moisture wicking fabric to keep you cool + dry\r\nPerformance jersey knit in a recycled poly blend\r\nLong sleeves + crossover hood\r\nKangaroo pouch at the front\r\nSeaming details along the hood and at the back\r\nCalvin Klein logo styling at the upper chest\r\nMachine wash\r\n100% recycled polyester\r\nImported\r\nStyle #: 21653280-420\r\nUniversal Style #: GMS4W328', '#calvinklein', '#calvinklein', '2024-06-13 23:54:43', NULL, 1, NULL, 1),
(34, 13, 11, 0, '\"Run H\" zipped hooded sweater', 'run-h-zipped-hooded-sweater', 3500000, 'Model is 1m89 / 6\'2\" and wearing a size M.\r\nOther pieces in the look:\r\n- \"Piqures sellier\" t-shirt (H467950HA90)\r\n- \"Run H\" jogging pants (H467790HA76)', 100, 'run-h-zipped-hooded-sweater_2.webp', '- Hood with drawstring\r\n- Rib-trim cuffs and bottom\r\n- Front pockets\r\n- Reflective Toilovent piping', '#HERMES', '#HERMES', '2024-06-14 00:00:58', NULL, 1, NULL, 1),
(35, 13, 11, 0, 'Cashmere \"Maillon Chaine d\'Ancre\" hooded jacket', 'cashmere-maillon-chaine-dancre-hooded-jacket', 7450000, 'Model is 1m91 / 6\'2\" and wearing a size M.\r\nOther pieces in the look:\r\n- \"Detail H\" turtleneck sweater (H467050HA81)\r\n- Straight cut jeans (H465400H602)', 100, 'cashmere-maillon-chaine-dancre-hooded-jacket_2.webp', 'Zipped hooded jacket in cashmere with \"Maillon Chaine d\'Ancre\" detail (100% cashmere)\r\n\r\n- Hood with drawstring\r\n- Ribbon in lambskin and contrasting intarsia \"Chaine d\'Ancre\" motif on the elbow\r\n- Rib-trim cuffs and jacket bottom\r\n- One gauge 12 thread\r\n\r\nThis piece runs true-to-size.', '#HERMES', '#HERMES', '2024-06-14 00:04:12', NULL, 1, NULL, 1),
(37, 9, 5, 0, 'Monogram Logo Crewneck T-Shirt', 'monogram-logo-crewneck-t-shirt', 1000000, 'Được thiết kế với tay áo ngắn và cổ tròn, chiếc áo phông này có kiểu dáng logo chữ lồng CK ở phía trước. Được làm hoàn toàn từ cotton mang lại cảm giác mềm mại, thoải mái khi mặc.', 100, 'monogram-logo-crewneck-t-shirt_2.webp', 'Thương hiệu đến từ Mỹ', '#calvinklein #t-shirt', '#calvinklein #t-shirt', '2024-06-14 00:15:09', NULL, 1, NULL, 1),
(38, 9, 5, 0, 'Standards Floral Collage Graphic T-Shirt', 'standards-floral-collage-graphic-t-shirt', 1800000, 'Các thiết kế tối giản, thiết yếu, được cân nhắc kỹ lưỡng đã được xác định lại theo hình dáng phù hợp với giới tính. Được làm từ cotton nguyên chất, chiếc áo phông này có kiểu dáng vừa vặn thoải mái với kiểu dáng đồ họa in lụa.', 100, 'standards-floral-collage-graphic-t-shirt_4.webp', 'Thiết kế phù hợp giới tính với kiểu dáng tối giản, thiết yếu\r\nÁo thun cotton nhỏ gọn nguyên chất mang lại sự thoải mái thoáng khí\r\nVừa vặn thoải mái: thả lỏng qua cánh tay, vừa vặn quanh cơ thể\r\nCổ tròn và tay áo ngắn\r\nĐồ họa in màn hình từ kho lưu trữ của chúng tôi\r\nMáy giặt\r\n100% chất liệu cotton\r\nĐã nhập\r\nCắt dựa trên kích thước của nam giới trong một phạm vi kích thước.\r\nNếu bạn mua size nam, size thông thường của bạn sẽ thoải mái hơn, giảm một size sẽ vừa vặn hơn.\r\nNếu bạn mua size dành cho nữ, giảm một size sẽ thoải mái hơn, giảm hai size sẽ vừa vặn hơn.', '#calvinklein #t-shirt', '#calvinklein #t-shirt', '2024-06-14 00:27:57', NULL, 1, NULL, 1),
(39, 9, 5, 0, 'Embroidered Night Flower Classic Crewneck T-Shirt', 'embroidered-night-flower-classic-crewneck-t-shirt', 1200000, 'Được làm từ 100% cotton, chiếc áo phông này mềm mại và thoáng khí, hoàn hảo để mặc hàng ngày. Kiểu dáng với tay áo ngắn và cổ tròn. Kiểu dáng cổ điển và có thêu bông hoa ở ngực trên.', 100, 'embroidered-night-flower-classic-crewneck-t-shirt_1.webp', 'Thiết kế hoa thêu ở phía trước với chi tiết logo\r\nHình bóng cổ điển\r\nTay áo ngắn + cổ tròn\r\nMáy giặt\r\n100% chất liệu cotton\r\nĐã nhập', '#calvinklein #t-shirt', '#calvinklein #t-shirt', '2024-06-14 00:32:42', NULL, 1, NULL, 1),
(40, 9, 8, 0, 'Cotton jersey T-shirt with embroidery', 'cotton-jersey-t-shirt-with-embroidery', 1000000, 'Lấy cảm hứng từ tinh thần mùa hè và các câu lạc bộ bãi biển trên bờ biển Ý, món đồ này là một phần của Gucci Lido. Chiếc áo phông ngoại cỡ này được làm từ vải jersey cotton mềm nhẹ và có chi tiết vòng Web và hình thêu Gucci.', 100, 'cotton-jersey-t-shirt-with-embroidery_1.jpg', 'Style ‎791547 XJGJT 9692', '#Gucci', '#Gucci', '2024-06-14 00:38:11', NULL, 1, NULL, 1),
(41, 8, 14, 1, 'Quần Jean Nam Ống Ôm Trơn Phối Màu Form Slim', 'quan-jean-nam-ong-om-tron-phoi-mau-form-slim', 700000, 'Sản phẩm của VIỆT NAM', 100, 'quan-jean-nam-ong-om-tron-phoi-mau-form-slim_1.webp', '10F23DPA012P', '#Routine', '#Routine', '2024-06-14 01:04:23', NULL, 1, NULL, 0),
(42, 14, 5, 1, 'Pride 5-Pack Boxer Brief', 'pride-5-pack-boxer-brief', 1000000, 'Hãy mặc nó với lòng kiêu hãnh. Phong cách cổ điển với phiên bản giới hạn màu sắc cầu vồng. Được thiết kế bằng chất liệu cotton co giãn mềm mại, chiếc quần lót boxer 5 múi này có dây thắt lưng có biểu tượng lặp lại linh hoạt và một túi có đường viền hỗ trợ. Tôn vinh sự kết nối, hòa nhập và đa dạng của con người dưới mọi hình thức.', 100, 'pride-5-pack-boxer-brief_1.webp', 'Kiểu dáng kiêu hãnh với bảng màu cầu vồng phiên bản giới hạn\r\nHỗn hợp cotton co giãn cực mềm mang lại sự thoải mái cao cấp, thoáng khí\r\nThắt lưng logo mềm mại, linh hoạt giữ được hình dáng sau khi mặc\r\nTúi hỗ trợ với các đường may tạo kiểu dáng đẹp vừa vặn\r\nĐi kèm trong một gói 5 chiếc\r\nMáy giặt\r\nThân: 74% cotton 21% cotton tái chế 5% elastane\r\nDây thắt lưng: 79% polyester 12% polyamit 9% elastane\r\nĐã nhập\r\nPhong cách #: 62103917-019\r\nPhong cách phổ quát #: NB3917', '#calvinklein #underwear', '#calvinklein #underwear', '2024-06-14 01:11:54', NULL, 1, NULL, 0),
(43, 14, 5, 1, 'Pride Jock Strap, Brief, + Trunk Set', 'pride-jock-strap-brief-trunk-set', 1000000, 'Được làm từ hỗn hợp cotton co giãn mềm mại, bộ đồ lót này bao gồm dây đeo quần, quần lót cạp trễ và quần cạp trễ. Có dây thắt lưng có logo linh hoạt và túi có đường viền hỗ trợ.', 100, 'pride-jock-strap-brief-trunk-set_4.webp', 'Bộ sản phẩm bao gồm dây đeo, quần lót cạp thấp và cốp xe cạp thấp\r\nChất cotton co dãn mềm mịn\r\nThắt lưng logo linh hoạt\r\nTúi có đường viền\r\nMáy giặt\r\nThân: 74% cotton 21% cotton tái chế 5% elastane\r\nDây thắt lưng: 66% polyamit 25% polyester 9% elastane\r\nĐã nhập\r\nPhong cách #: 62103877-001\r\nPhong cách phổ quát #: NB387', '#calvinklein #underwear', '#calvinklein #underwear', '2024-06-14 01:14:43', NULL, 1, NULL, 0),
(44, 14, 5, 1, 'Intense Power Micro 3-Pack Boxer Brief', 'intense-power-micro-3-pack-boxer-brief', 1800000, 'Một sự lặp lại táo bạo của logo mang tính biểu tượng của chúng tôi. Sự thoải mái tối đa và tăng cường chuyển động. Chiếc quần lót boxer Calvin Klein này được làm từ sợi microfiber mượt mà với phần cạp mềm mại, êm ái và một chiếc túi kiểu dáng đẹp với các đường may tinh gọn mang lại vẻ ngoài hiện đại, không thể nhầm lẫn. Đi kèm trong một gói 3 chiếc.', 100, 'intense-power-micro-3-pack-boxer-brief_1.webp', 'Sợi microfiber mềm mượt mang lại sự thoải mái tối đa với chuyển động nâng cao\r\nCạp quần được tái chế, in đậm logo vẫn giữ được hình dáng sau khi mặc\r\nTúi hỗ trợ với các đường may tạo kiểu dáng đẹp vừa vặn\r\nĐi kèm trong 3 gói\r\nMáy giặt\r\nThân: 88% polyester tái chế 12% elastane\r\nDây thắt lưng: 61% polyamit 27% polyester 12% elastane\r\nĐã nhập\r\nPhong cách #: 62023612-019\r\nPhong cách phổ quát #: NB3612', '#calvinklein #underwear', '#calvinklein #underwear', '2024-06-14 01:19:03', NULL, 1, NULL, 0),
(45, 14, 5, 1, 'Intense Power Micro 3-Pack Hip Brief', 'intense-power-micro-3-pack-hip-brief', 1600000, 'Một sự lặp lại táo bạo của logo mang tính biểu tượng của chúng tôi. Sự thoải mái tối đa và tăng cường chuyển động. Chiếc quần lót hông Calvin Klein này được làm từ sợi microfiber mượt mà với phần cạp mềm mại, êm ái và một chiếc túi kiểu dáng đẹp với các đường may tinh gọn mang lại vẻ ngoài hiện đại, không thể nhầm lẫn. Đi kèm trong một gói 3 chiếc.', 100, 'intense-power-micro-3-pack-hip-brief_1.webp', 'Silky soft microfiber for maximum comfort with enhanced movement\r\nRecycled, bold logo waistband retains shape wear after wear\r\nSupportive pouch with contoured seams for a sleek fit\r\nComes in a 3-pack\r\nMachine wash\r\nBody: 88% reprocessed polyester 12% elastane\r\nWaistband: 61% polyamide 27% reprocessed polyester 12% elastane\r\nImported\r\nStyle #: 62023610-029\r\nUniversal Style #: NB3610', '#calvinklein #underwear', '#calvinklein #underwear', '2024-06-14 01:25:54', NULL, 1, NULL, 0),
(46, 11, 11, 0, '\"Rayure\" overshirt', 'rayure-overshirt', 7250000, 'Chiếc áo khoác ngoài này là một loại trang phục lai linh hoạt, sẽ bổ sung cho trang phục mùa xuân hoặc mùa hè của bạn. Ở đây, nó được thiết kế bằng vải kỹ thuật sọc gợi nhớ đến một chiếc áo sơ mi nhẹ mà không ảnh hưởng đến chức năng nhờ hai túi ngực.\r\nVới nhiều màu sắc mùa hè, nó sẽ tạo thêm điểm nhấn vui tươi cho tủ quần áo xuân hè của bạn.', 100, 'rayure-overshirt_1.webp', 'Buttoned overshirt in polyester and water-repellent technical cotton with \"Rayure\" detail (55% polyester, 45% cotton)\r\n- Front flap pockets\r\n- Front with \"Hermès Paris\" engraved snap closures\r\n- Partially lined\r\nMade in France\r\nBack length: 29.1\" | The dimensions indicated correspond to a size 48, they may vary by +/- 0.4\" depending on the size.', '#HERMES #SHIRT', '#HERMES #SHIRT', '2024-06-14 01:34:07', NULL, 1, NULL, 1),
(47, 11, 11, 1, 'Short-sleeve sporty fit shirt', 'short-sleeve-sporty-fit-shirt', 3450000, 'Người mẫu cao 1m89 / 6\'2\" và mặc size M.\r\nCác phần khác trong giao diện:\r\n- Quần ôm Saint Germain (H455020H21W)', 100, 'short-sleeve-sporty-fit-shirt_1.webp', 'Sporty fit shirt in compact cotton poplin (100% cotton)\r\n\r\n- Emile collar\r\n- Pure mother-of-pearl buttons\r\n- Short sleeves\r\n- Front flap pocket with leather tab\r\n\r\nMade in France\r\n\r\nLength: 28.3\" | The dimensions indicated correspond to a size 39, they may vary by +/- 0.4\" depending on the size.', '#HERMES #shirt', '#HERMES #shirt', '2024-06-14 01:37:00', NULL, 1, NULL, 0),
(48, 11, 5, 0, 'Slim Stretch Shirt', 'slim-stretch-shirt', 2000000, 'Được thiết kế riêng và tinh tế, chiếc áo sơ mi dệt dài tay này được thiết kế chắc chắn với chất liệu cotton co giãn cực kỳ mềm mại. Được thiết kế với logo thêu chữ lồng ở ngực mang lại vẻ ngoài mang tính biểu tượng, cài khuy phía trước và cổ tay dạng thùng tạo nên chiếc áo sơ mi Calvin Klein cao cấp và linh hoạt.', 100, 'slim-stretch-shirt_1.webp', 'Provides ultimate comfort by stretching as you move\r\nExtra soft cotton stretch blend for a smooth, flexible feel\r\nSlim fit: narrow through arms, fitted around body\r\nPoint collar and button-front\r\nEmbroidered monogram logo at the upper chest\r\nLong sleeves and shirttail hem\r\nMachine wash\r\n96% cotton 4% elastane\r\nImported\r\nStyle #: 22701000-410\r\nUniversal Style #: 40CM100', '#calvinklein #shirt', '#calvinklein #shirt', '2024-06-16 18:52:26', NULL, 1, NULL, 1),
(49, 11, 5, 0, 'Stretch Cotton Slim Fit Thin Stripe Button-Down Shirt', 'stretch-cotton-slim-fit-thin-stripe-button-down-shirt', 2000000, 'Kiểu dáng tinh tế với các chi tiết được cân nhắc kỹ lưỡng, chiếc áo sơ mi dệt dài tay này được cắt may vừa vặn với chất liệu cotton co giãn cực kỳ mềm mại. Được thiết kế với logo chữ lồng mang tính biểu tượng ở ngực và các nút đóng phía trước tạo nên một chiếc Calvin Klein cao cấp và linh hoạt.', 100, 'stretch-cotton-slim-fit-thin-stripe-button-down-shirt_1.webp', 'Sọc dọc mỏng cho thiết kế cổ điển\r\nHỗn hợp cotton co giãn cực mềm cho cảm giác mịn màng, linh hoạt\r\nÔm vừa vặn: thu hẹp qua cánh tay, ôm sát cơ thể\r\nLogo monogram thêu mang tính biểu tượng\r\nCổ áo nhọn và tay áo dài\r\nCài khuy phía trước và viền đuôi áo\r\nMáy giặt\r\n95% bông 5% elastane\r\nĐã nhập\r\ndài 30\"\r\nPhong cách #: 22890108-420\r\nPhong cách phổ quát #: 40BM108', '#calvinklein #shirt', '#calvinklein #shirt', '2024-06-14 01:43:06', NULL, 1, NULL, 1),
(52, 126, 17, 0, 'CASIO MTS-100D-2A', 'casio-mts-100d-2a', 2000000, 'Casio MTS-100D-2AVDF là một trong những mẫu đồng hồ nam sang trọng, lịch lãm đến từ thương hiệu uy tín Casio. Với thiết kế tối giản kết hợp cùng dây đeo kim loại sáng, sang, mặt kính sapphire chống trầy xước tốt, pin lên tới 10 năm, mẫu đồng hồ này đã được nhiều người lựa chọn như một phụ kiện quan trọng.', 100, 'casio-mts-100d-2a_1.webp', 'Kích thước của MTS-100 khá nhỏ gọn – 47 × 41.3 × 8.8 mm. Độ dày vừa phải tạo sự dễ chịu cho người đeo, đồng hồ Casio MTS-100D-2AVDF sử dụng pin 10 năm đây là dòng pin siêu bền bỉ và chỉ dành riêng cho các mẫu đồng hồ Casio nam dây kim loại.', '#casio', '#casio', '2024-06-23 04:39:11', NULL, 1, NULL, 1),
(53, 126, 17, 0, 'CASIO AMW-880-1A', 'casio-amw-880-1a', 2299998, 'Sản phẩm mà Casio cho ra mắt đều là những chiếc đồng hồ không chỉ đơn giản để hiển thị thời gian. Không chỉ là một phụ kiện, một chiếc đồng hồ, mà Casio AMW-880-1AVDF còn là một người bạn đồng hành hữu ích với phái mạnh.', 100, 'casio-amw-880-1a_1.webp', 'Casio AMW-880-1AVDF được đội ngũ Casio sử dụng niềng có cấu tạo từ chất liệu kim loại thép không gỉ 316L. Chất liệu này luôn dành được nhiều lời khen từ giới mộ điệu về khả năng chịu lực khá tốt, tuổi thọ bền.', '#casio', '#casio', '2024-06-23 04:43:26', NULL, 1, NULL, 1),
(54, 126, 17, 0, 'CASIO AQ-230GA-9D', 'casio-aq-230ga-9d', 1350000, 'Bạn đang tìm kiếm một chiếc đồng hồ đẳng cấp, phong cách nhưng vẫn đảm bảo chất lượng và tính năng vượt trội? Đừng bỏ lỡ cơ hội sở hữu Casio AQ-230GA-9DMQ – một biểu tượng của sự tinh tế và cá tính thuộc thương hiệu Casio đình đám. Hãy cùng Casio.hcm khám phá các đặc điểm nổi bật của sản phẩm này qua bài viết sau đây.', 100, 'casio-aq-230ga-9d_1.webp', 'Bảo hành lên đến 5 năm cho máy\r\nThay pin miễn phí trọn đời\r\nHỗ trợ đổi mới trong vòng 7 ngày nếu không thích\r\nĐổi trả 1-1 trong vòng 30 ngày đầu sử dụng nếu lỗi thuộc về NSX', '#casio', '#casio', '2024-06-23 04:46:50', NULL, 1, NULL, 1),
(55, 126, 17, 0, 'CASIO MTP-1374D-2A', 'casio-mtp-1374d-2a', 1700000, 'Thương hiệu đồng hồ Casio Nhật Bản đã thành công chế tác ra chiếc đồng hồ MTP-1374D-2AVDF – chiếc đồng hồ 6 kim nổi tiếng với thiết kế nam tính, phong cách thời trang với nhiều tính năng tiện ích. Casio MTP-1374D-2AVDF đến từ thương hiệu Nhật Bản, với thiết kế tinh xảo, sự bố trí các chi tiết hợp lý đã mang lại ấn tượng, khẳng định cá tính của phái mạnh trên đôi tay.', 100, 'casio-mtp-1374d-2a_1.webp', 'Đồng hồ phụ hiển thị thứ: cho biết thứ ngày trong tuần\r\nĐồng hồ phụ hiển thị ngày: nhận diện tính năng này thông qua khung số có chứa số lớn nhất là 31.\r\nĐồng hồ phụ hiển thị 24 giờ: vòng quay chỉ các mốc thời gian 24h trong ngày', '#casio', '#casio', '2024-06-23 04:49:57', NULL, 1, NULL, 1),
(56, 126, 17, 0, 'CASIO EDIFICE EFR-526L-1A', 'casio-edifice-efr-526l-1a', 2600000, 'Không thể phủ nhận độ hot của chiếc đồng hồ thể thao Casio EFR-526L-1AVUDF khi đây là một trong những sản phẩm được giới trẻ săn đón nhất hiện nay. Sự ưu chuộng đó không chỉ đến từ thiết kế bên ngoài hay tính năng thể thao độc đáo, mà chính chất lượng vượt trội cũng như giá thành bình dân đã giúp sản phẩm luôn nằm trong top những chiếc đồng hồ Edifice bán chạy của hãng.', 100, 'casio-edifice-efr-526l-1a_1.webp', 'Ở vị trí 6 giờ: Mặt số phụ hiển thị đồng hồ Chronograph 60 phút\r\nỞ vị trí 9 giờ: Mặt số phụ hiển thị đồng hồ Chronograph 60 giây\r\nỞ vị trí 12 giờ: Mặt số phụ hiển thị đồng hồ Chronograph 1/10 giây', '#casio', '#casio', '2024-06-23 04:52:14', NULL, 1, NULL, 1),
(57, 126, 17, 0, 'CASIO EDIFICE EFR-S108D-1A', 'casio-edifice-efr-s108d-1a', 3450000, 'Casio không chỉ là một nhãn hiệu đồng hồ mà còn là biểu tượng của sự sáng tạo và đổi mới trong ngành công nghiệp này. Trong bài viết này, chúng ta sẽ cùng khám phá một trong những phiên bản xuất sắc của dòng Casio Edifice – Casio EFR-S108D-1AVUDF, đồng thời tìm hiểu về sự kết hợp hoàn hảo giữa đẳng cấp và tính năng mà sản phẩm này mang lại.', 100, 'casio-edifice-efr-s108d-1a_1.webp', 'Để đảm bảo bạn đang sở hữu một sản phẩm chính hãng và đảm bảo chất lượng, hãy đến với Casio.hcm – nơi cung cấp đồng hồ Casio chính hãng uy tín nhất. Tại đây, bạn sẽ được phục vụ bởi đội ngũ nhân viên chuyên nghiệp và có cơ hội trải nghiệm những mẫu đồng hồ Casio Edifice đẳng cấp nhất.', '#casio', '#casio', '2024-06-23 04:54:25', NULL, 1, NULL, 1),
(58, 126, 17, 0, 'CASIO EDIFICE ECB-S100D-1A', 'casio-edifice-ecb-s100d-1a', 5800000, 'Casio Edifice – thương hiệu đồng hồ kim loại hiệu suất cao ra đời với phương châm “Tốc độ và Thông minh” thời gian qua đã cho ra mắt dòng sản phẩm ECB-S100D mới có thể kết nối với điện thoại thông minh để hiển thị giờ hiện hành với độ chính xác cao, quản lý lịch cá nhân và tự động điều chỉnh cài đặt múi giờ theo vị trí hiện tại của bạn.', 100, 'casio-edifice-ecb-s100d-1a_1.webp', 'Hãng Edifice Nhật Bản với khái niệm “tốc độ và trí tuệ” nên đồng hồ Casio Edifice ECB-S100D-1ADF được ra đời, dành cho Nam với dây đeo kim loại, kết nối điện thoại thông qua bluetooth, pin năng lượng mặt trời, chống nước WR100M, Size 46mm, nằm trong bộ sưu tập đồng hồ mới nhất Casio Edifice Nam, sang trọng nhưng không kém phần đậm chất thể thao.', '#casio', '#casio', '2024-06-23 04:57:13', NULL, 1, NULL, 1),
(59, 126, 17, 0, 'CASIO EDIFICE EQB-1100YDC-1A', 'casio-edifice-eqb-1100ydc-1a', 10000000, 'Thuộc top mẫu đồng hồ nam phân khúc dưới 1 triệu được săn đón nhất, CASIO EDIFICE EQB-1100YDC-1A có thiết kế khá đơn giản, thanh lịch mà vẫn đảm bảo tính thẩm mỹ cho người đeo.\r\nĐây là một trong những mẫu đồng hồ bán chạy bởi sự trang nhã, tính năng lịch ngày tiện dụng mà giá lại quá hợp lý.', 100, 'casio-edifice-eqb-1100ydc-1a_1.webp', 'Mặt đồng hồ có thiết kế truyền thống với kiểu dáng tròn được bao bọc bởi lớp kính khoáng chịu lực tốt. Xung quanh là khung viền thép bạc 316L không gỉ giúp đồng hồ luôn trông như mới, bền bỉ, sáng bóng và tạo nên vẻ ngoài thanh lịch.', '#casio', '#casio', '2024-06-23 04:59:40', NULL, 1, NULL, 1),
(60, 127, 18, 0, 'SAUVAGE ELIXIR', 'sauvage-elixir', 3500000, 'Sauvage Elixir là một loại nước hoa có hương thơm đậm đặc đặc biệt* thấm đẫm sự tươi mát đặc trưng của Sauvage với hương gia vị say đắm, tinh chất hoa oải hương \"được thiết kế riêng\" và sự pha trộn của các loại gỗ phong phú tạo thành dấu ấn đặc trưng cho dấu vết mạnh mẽ, xa hoa và quyến rũ của nó.', 100, 'sauvage-elixir_1.jpg', 'Hương thơm Sauvage Elixir được tạo ra giống như một loại rượu mùi hảo hạng được làm từ những nguyên liệu đặc biệt. Sự tập trung này được thực hiện nhờ chất lượng vượt trội của nguyên liệu thô: Sauvage Elixir là một loại nước hoa độc đáo và hiếm có như mặt trăng đỏ trên bầu trời đêm.', '#dior', '#dior', '2024-06-23 05:11:30', NULL, 1, NULL, 1),
(61, 127, 5, 0, 'Defy Parfum', 'defy-parfum', 2700000, 'Mạnh mẽ, thách thức và vô cùng gợi cảm. Nước hoa Calvin Klein Defy dành cho nam giới là sự tương phản táo bạo giữa hương gỗ đàn hương gợi cảm và hương thơm tươi mát nhẹ nhàng. Dành cho người nổi loạn cuối cùng, người chân thực, chấp nhận rủi ro và là người tạo ra sự thay đổi. Dám thách thức.', 100, 'defy-parfum_1.webp', 'Mạnh mẽ, thách thức và vô cùng gợi cảm. Nước hoa Calvin Klein Defy dành cho nam giới là sự tương phản táo bạo giữa hương gỗ đàn hương gợi cảm và hương thơm tươi mát nhẹ nhàng. Dành cho người nổi loạn cuối cùng, người chân thực, chấp nhận rủi ro và là người tạo ra sự thay đổi. Dám thách thức.', '#calvinklein', '#calvinklein', '2024-06-23 05:18:48', NULL, 1, NULL, 1),
(62, 127, 5, 0, 'Defy Eau De Toilette', 'defy-eau-de-toilette', 3200000, 'Calvin Klein Defy là sự tương phản táo bạo giữa sự tươi mát tràn đầy sinh lực và hương gỗ mạnh mẽ. Dành cho người đàn ông hiện đại phá vỡ ranh giới trong khi khám phá những sự thật đích thực của mình và những sự tương phản bên trong.', 100, 'defy-eau-de-toilette_1.webp', 'Mùi hương mở ra với sự pha trộn cam quýt gây nghiện làm nổi bật cam bergamot sắc nét và hoa oải hương tươi mát. Dầu cỏ hương bài có mùi đất và chắc chắn—có nguồn gốc từ Haiti—là trung tâm của hương thơm, kết nối các yếu tố kết cấu sống động với hương hổ phách phong phú và lôi cuốn.', '#calvinklein', '#calvinklein', '2024-06-23 05:21:10', NULL, 1, NULL, 1),
(63, 127, 5, 0, 'Eternity Aromatic Essence For Men Gift Set', 'eternity-aromatic-essence-for-men-gift-set', 3500000, 'Cây bách xù tươi gây nghiện và mãnh liệt kết hợp với kem dừa, được làm từ một lượng bạch đậu khấu. Hương thơm CK truyền cảm hứng và ham muốn. Quyến rũ. oi bức. Mạnh. Trải nghiệm bản chất của sự vĩnh cửu.', 100, 'eternity-aromatic-essence-for-men-gift-set_1.webp', 'Cây bách xù tươi gây nghiện và mãnh liệt kết hợp với kem dừa, được làm từ một lượng bạch đậu khấu. Hương thơm CK truyền cảm hứng và ham muốn. Quyến rũ. oi bức. Mạnh. Trải nghiệm bản chất của sự vĩnh cửu.', '#calvinklein', '#calvinklein', '2024-06-23 05:23:02', NULL, 1, NULL, 1),
(64, 127, 5, 0, 'Eternity for Men Eau De Toilette Gift Set', 'eternity-for-men-eau-de-toilette-gift-set', 1800000, 'Đặc biệt. Lãng mạn. Vượt thời gian. Tinh thần của người đàn ông ngày nay: nhạy cảm mà nam tính, tinh tế nhưng mạnh mẽ với sức sống hiện đại và sự tự tin.', 100, 'eternity-for-men-eau-de-toilette-gift-set_1.webp', 'Đặc biệt. Lãng mạn. Vượt thời gian. Tinh thần của người đàn ông ngày nay: nhạy cảm mà nam tính, tinh tế nhưng mạnh mẽ với sức sống hiện đại và sự tự tin.', '#calvinklein', '#calvinklein', '2024-06-23 05:26:34', NULL, 1, NULL, 1),
(65, 127, 11, 0, 'Voyage d\'Hermès Parfum', 'voyage-dhermes-parfum', 2600000, 'Vào năm 2011, Jean-Claude Ellena đã tạo ra Voyage d\'Hermès Parfum, một sự tái hiện mãnh liệt và hào phóng của hương thơm ban đầu. \"Tôi đã chuyển từ ý tưởng \'tập trung\' công thức sang tập trung vào cường độ nhận thức và tầm quan trọng của dấu vết hương thơm.\"', 100, 'voyage-dhermes-parfum_1.webp', 'Vào năm 2011, Jean-Claude Ellena đã tạo ra Voyage d\'Hermès Parfum, một sự tái hiện mãnh liệt và hào phóng của hương thơm ban đầu. \"Tôi đã chuyển từ ý tưởng \'tập trung\' công thức sang tập trung vào cường độ nhận thức và tầm quan trọng của dấu vết hương thơm.\"', '#hermes', '#hermes', '2024-06-23 05:29:56', NULL, 1, NULL, 1),
(66, 127, 11, 0, 'Terre d\'Hermes Eau de toilette', 'terre-dhermes-eau-de-toilette', 2400000, 'Terre d\'Hermes kể lại mối quan hệ giữa con người và trái đất, cuộc đối thoại khiêm tốn và hài hòa của ông với các yếu tố của thiên nhiên. Chính mùi hương đã kết nối con người với nguồn gốc của mình, với nguồn sức mạnh sáng tạo của mình.', 100, 'terre-dhermes-eau-de-toilette_1.webp', 'Kể từ năm 2016, nhà chế tạo nước hoa của Hermès, Christine Nagel đã khám phá tầm nhìn của mình về Terre để xác định những khả năng mới.', '#hermes', '#hermes', '2024-06-23 05:35:03', NULL, 1, NULL, 1),
(67, 127, 11, 0, 'H24 Eau de toilette', 'h24-eau-de-toilette', 2000000, 'H24 là loại nước hoa đầu tiên thể hiện con người đương đại theo quan điểm của Hermès.\r\nMột loại nước hoa sống động, gợi cảm và tươi sáng, bắt nguồn từ sự pha trộn táo bạo giữa thiên nhiên và công nghệ.\r\nMột vật thể có thể nạp lại có hình dạng khí động học;\r\nHộp giấy được tái chế và tái chế 100%, được trang trí bằng lưới màu vôi, khép kín nhưng mở ra không gian.', 100, 'h24-eau-de-toilette_1.webp', 'H24 là loại nước hoa đầu tiên thể hiện con người đương đại theo quan điểm của Hermès.\r\nMột loại nước hoa sống động, gợi cảm và tươi sáng, bắt nguồn từ sự pha trộn táo bạo giữa thiên nhiên và công nghệ.\r\nMột vật thể có thể nạp lại có hình dạng khí động học;\r\nHộp giấy được tái chế và tái chế 100%, được trang trí bằng lưới màu vôi, khép kín nhưng mở ra không gian.', '#hermes', '#hermes', '2024-06-23 05:36:32', NULL, 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_productsale`
--

CREATE TABLE `db_productsale` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(1000) NOT NULL,
  `product_id` int(10) UNSIGNED NOT NULL,
  `price_sale` double NOT NULL,
  `discount` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_productsale`
--

INSERT INTO `db_productsale` (`id`, `name`, `product_id`, `price_sale`, `discount`, `status`, `created_at`, `updated_at`) VALUES
(5, 'Quần Jean Nam Ống Ôm Trơn Phối Màu Form Slim', 41, 350000, 50, 1, '2024-06-29 07:50:48', '2024-06-29 07:50:48'),
(6, 'Pride 5-Pack Boxer Brief', 42, 600000, 40, 1, '2024-06-29 07:53:18', '2024-06-29 07:53:18'),
(7, 'Pride Jock Strap, Brief, + Trunk Set', 43, 750000, 25, 1, '2024-06-29 07:53:46', '2024-06-29 07:53:46'),
(8, 'Intense Power Micro 3-Pack Hip Brief', 45, 1360000, 15, 1, '2024-06-29 08:08:18', '2024-06-29 08:08:18'),
(9, 'Intense Power Micro 3-Pack Boxer Brief', 44, 900000, 50, 1, '2024-06-29 08:08:29', '2024-06-29 08:08:29');

-- --------------------------------------------------------

--
-- Table structure for table `db_slider`
--

CREATE TABLE `db_slider` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(1000) NOT NULL,
  `position` int(10) NOT NULL,
  `link` varchar(1000) DEFAULT NULL,
  `slug` varchar(1000) NOT NULL,
  `description` varchar(1000) NOT NULL,
  `image` varchar(1000) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_slider`
--

INSERT INTO `db_slider` (`id`, `name`, `position`, `link`, `slug`, `description`, `image`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(1, 'Slider 1', 1, 'slider1', 'slider-1', 'Slider-1', 'slider-1.webp', '2024-06-16 01:20:30', '2024-06-16 01:20:30', 1, NULL, 1),
(2, 'Slider 2', 1, 'slider 2', 'slider-2', 'slider-2', 'slider-2.jpg', '2024-06-16 01:23:17', '2024-06-16 01:23:17', 1, NULL, 1),
(3, 'Slider-3', 1, 'Slider-3', 'slider-3', 'Slider-3', 'slider-3.jpg', '2024-06-16 01:25:36', '2024-06-16 01:25:36', 1, NULL, 1),
(4, 'Banner1', 0, '/product-brand/5', 'calvin-klein', '', 'calvin-klein.jpg', '2024-06-28 15:26:18', '2024-06-28 15:26:18', 1, NULL, 1),
(5, 'test', 0, NULL, 'test', 'test', 'test.jpg', '2024-06-29 01:33:59', '2024-06-29 01:43:06', 1, 1, 1),
(6, 'Hermes', 0, '/product-category/127', 'hermes', 'hermes', 'hermes.jpg', '2024-06-29 08:14:11', '2024-06-29 08:14:11', 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_storage`
--

CREATE TABLE `db_storage` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `category_id` int(10) UNSIGNED NOT NULL,
  `brand_id` int(10) UNSIGNED NOT NULL,
  `name` varchar(1000) NOT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `qty` int(10) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `db_topic`
--

CREATE TABLE `db_topic` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(1000) NOT NULL,
  `slug` varchar(1000) NOT NULL,
  `parent_id` int(10) UNSIGNED NOT NULL,
  `description` varchar(1000) NOT NULL,
  `date_up` date NOT NULL,
  `image` varchar(1000) NOT NULL,
  `metakey` varchar(255) NOT NULL,
  `metadesc` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(3) UNSIGNED NOT NULL DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_topic`
--

INSERT INTO `db_topic` (`id`, `name`, `slug`, `parent_id`, `description`, `date_up`, `image`, `metakey`, `metadesc`, `created_at`, `updated_at`, `created_by`, `updated_by`, `status`) VALUES
(1, 'Bài viết 1', 'bai-viet-1', 0, 'Thời trang không chỉ là một lĩnh vực mua sắm và trang phục, mà còn là một phần không thể thiếu của cuộc sống hàng ngày của chúng ta. Nó không chỉ giúp chúng ta thể hiện phong cách cá nhân mà còn phản ánh cảm xúc, vị thế và cái nhìn của bản thân đến với thế giới bên ngoài. Thời trang không những tạo ra sự tự tin, mà còn là nguồn cảm hứng và niềm vui cho mỗi cá nhân.', '2024-05-21', 'b1.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1),
(2, 'Bài viết 2', 'bai-viet-2', 0, 'Mỗi mùa thời trang mới đều mang lại những xu hướng mới, từ kiểu dáng đến màu sắc, từ chất liệu đến phối cảm waterway. Người ta thường nói rằng thời trang là cách bạn tự biểu hiện bản thân mình mà không cần nói. Việc chọn lựa trang phục không chỉ dựa vào sở thích cá nhân mà còn phụ thuộc vào cơ hội và hoàn cảnh mỗi người đang trải qua.', '2024-05-21', 'b2.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1),
(3, 'Bài viết 3', 'bai-viet-3', 0, 'Ngoài việc là nguồn cảm hứng sáng tạo, thời trang còn mang đến nhiều giá trị khác nhau trong cuộc sống hàng ngày. Thời trang công sở, chẳng hạn, không chỉ giúp người mặc tự tin và chuyên nghiệp mà còn tạo sự chuyên nghiệp và tôn trọng trong môi trường làm việc. Thời trang dành cho sự kiện đặc biệt như đám cưới hay tiệc tùng cũng giúp người mặc tỏa sáng và ghi điểm trong mắt người khác.', '2024-05-21', 'b3.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1),
(4, 'Bài viết 4', 'bai-viet-4', 0, 'Ngoài ra, thời trang còn là nơi thể hiện sự sáng tạo và cá nhân hóa. Những ai có niềm đam mê với việc kết hợp trang phục, phụ kiện và trang sức sẽ tạo ra những outfit độc đáo và ấn tượng. Họ không ngần ngại thử nghiệm với những mẫu mới, màu sắc táo bạo hay phong cách mang tính cá nhân.', '2024-05-21', 'b4.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1),
(5, 'Bài viết 5', 'bai-viet-5', 0, 'Thời trang không bao giờ ngừng phát triển và biến đổi theo thời gian. Điều này đã tạo nên sự phong phú và đa dạng trong ngành công nghiệp này, đồng thời đánh dấu xu hướng và phong cách riêng cho mỗi thập kỷ. Từ những bộ cánh cổ điển đến những xu hướng avant-garde, thời trang không ngừng thách thức sự sáng tạo và cái nhìn của con người về vẻ đẹp và phong cách.', '2024-05-21', 'b5.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1),
(6, 'Bài viết 6', 'bai-viet-6', 9, 'Thời trang không bao giờ ngừng phát triển và biến đổi theo thời gian. Điều này đã tạo nên sự phong phú và đa dạng trong ngành công nghiệp này, đồng thời đánh dấu xu hướng và phong cách riêng cho mỗi thập kỷ. Từ những bộ cánh cổ điển đến những xu hướng avant-garde, thời trang không ngừng thách thức sự sáng tạo và cái nhìn của con người về vẻ đẹp và phong cách.', '2024-05-21', 'b6.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1),
(7, 'Bài viết 7', 'bai-viet-7', 0, 'Thời trang không bao giờ ngừng phát triển và biến đổi theo thời gian. Điều này đã tạo nên sự phong phú và đa dạng trong ngành công nghiệp này, đồng thời đánh dấu xu hướng và phong cách riêng cho mỗi thập kỷ. Từ những bộ cánh cổ điển đến những xu hướng avant-garde, thời trang không ngừng thách thức sự sáng tạo và cái nhìn của con người về vẻ đẹp và phong cách.', '2024-05-21', 'b7.jpg', '', '', '2024-05-21 03:47:32', NULL, 1, NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `db_user`
--

CREATE TABLE `db_user` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `image` varchar(1000) DEFAULT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `roles` varchar(255) NOT NULL,
  `country` varchar(255) DEFAULT NULL,
  `birthday` date DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(4) NOT NULL DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `db_user`
--

INSERT INTO `db_user` (`id`, `name`, `email`, `phone`, `image`, `username`, `password`, `address`, `roles`, `country`, `birthday`, `created_by`, `created_at`, `updated_at`, `updated_by`, `status`) VALUES
(1, 'Le Tan Cuong', 'tester@gmail.com', '0909555852', '.jpg', 'ltc', '$2y$10$/V0ir6qzY1RqseZgbJ6UN.6yrAuXt9M/I3POGX59Mp/vmBZcIF9HO', 'Nga 4', '1', 'Trung Quốc', '2024-06-12', 1, '2024-06-12 05:20:42', '2024-06-29 00:19:57', 1, 2),
(6, 'Le Tan Cuong', 'cloudu264@gmail.com', '0395542706', NULL, 'ltcnew', '$2y$10$cV/Sl96u0FVqAlo5G2aoHuLf3vbZT9mWLcwO6xf212J16Ap8qr9dW', '20 Tang Nhon Phu TP.Thu Duc', '2', 'Việt nam', '2024-06-19', 1, '2024-06-13 01:23:56', '2024-06-19 00:39:15', 1, 1),
(8, 'Le Tan Cuong', 'letancuong2706@gmail.com', '0909777999', NULL, 'LTCtest', '$2y$10$qp5m6R5/TEHdgeCbhKa2Oe8iuqdr1DJFyCsWCPVQHh0IgUk.gkhOe', 'Phuong Da cao Quan 1', '2', 'Việt nam', NULL, 1, '2024-06-19 15:18:10', '2024-06-19 18:47:21', 1, 1),
(10, 'Niga ni', 'ongmat225@gmail.com', '0396661111', NULL, 'nigani', '$2y$10$bdQneUsw1GkcZEffKoSkOe1tYZzFco6mf4gGj6W2pwLoTqnXjpk5q', '25 Tang Nhon Phu A', '2', 'null', NULL, 1, '2024-06-29 07:27:07', '2024-06-29 07:29:49', 1, 1),
(12, 'name', 'badbee276@gmail.com', 'phone', NULL, 'badbee', '$2y$10$I02Dev52Ka.B5.2/eFStIeptAyldbyCeQ56MLbaEOkWh9.UiOb/9e', 'address', '2', NULL, NULL, 1, '2024-06-29 20:21:08', '2024-06-29 20:21:08', NULL, 1);

-- --------------------------------------------------------

--
-- Table structure for table `discount_coupons`
--

CREATE TABLE `discount_coupons` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `discount_percent` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `discount_coupons`
--

INSERT INTO `discount_coupons` (`id`, `start_date`, `end_date`, `discount_percent`, `created_at`, `updated_at`) VALUES
(1, '2024-05-27', '2024-05-31', 10, '2024-05-27 00:36:01', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `email_verifications`
--

CREATE TABLE `email_verifications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(255) NOT NULL,
  `verification_code` varchar(255) NOT NULL,
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_100000_create_password_resets_table', 1),
(2, '2019_08_19_000000_create_failed_jobs_table', 1),
(3, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(4, '2023_05_31_111712_create_brand_table', 1),
(5, '2023_05_31_111719_create_category_table', 1),
(6, '2023_05_31_111726_create_contact_table', 1),
(7, '2023_05_31_111736_create_menu_table', 1),
(8, '2023_05_31_111746_create_order_table', 1),
(9, '2023_05_31_111754_create_orderdetail_table', 1),
(10, '2023_05_31_111800_create_product_table', 1),
(11, '2023_05_31_111808_create_post_table', 1),
(12, '2023_05_31_111815_create_slider_table', 1),
(13, '2023_05_31_111822_create_topic_table', 1),
(14, '2023_05_31_111830_create_user_table', 1),
(15, '2024_05_20_203117_create_cart_table', 1),
(16, '2024_05_21_112923_create_imagesproduct_table', 1),
(17, '2024_06_03_225611_create_db_coupons_table', 1),
(18, '2024_06_05_050333_create_banner_table', 1),
(19, '2024_06_05_050458_create_notification_table', 1),
(20, '2024_06_06_100756_create_table_users', 1),
(21, '2024_06_11_032334_create_email_verifications_table', 1),
(22, '2024_06_19_151713_create_storage_table', 2),
(23, '2024_06_20_104733_create_productsale_table', 3);

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(33, 'App\\Models\\Users', 3, 'authToken', '133f5279cd913a2505f3fd8f3369b74215a6833c54fc4d5751f6144f9e2f42fc', '[\"*\"]', NULL, NULL, '2024-06-10 14:38:15', '2024-06-10 14:38:15'),
(34, 'App\\Models\\Users', 3, 'authToken', 'e61ef162dbbce0746de4790403041543ba79282662945ab0afd34d17defac0cd', '[\"*\"]', '2024-06-10 14:44:01', '2024-06-11 14:41:08', '2024-06-10 14:41:08', '2024-06-10 14:44:01'),
(38, 'App\\Models\\Users', 6, 'authToken', '8185b363358de88ce436d8602258a162d3f4ff679641c00fb4f234829001d190', '[\"*\"]', NULL, NULL, '2024-06-10 18:55:34', '2024-06-10 18:55:34'),
(42, 'App\\Models\\Users', 1, 'authToken', '8cb645a348f37a0c654a586be475f1a814e0d010466fe39522e9fbdba7e59511', '[\"*\"]', '2024-06-11 17:56:06', '2024-06-12 01:34:59', '2024-06-11 01:34:59', '2024-06-11 17:56:06'),
(45, 'App\\Models\\Users', 3, 'authToken', 'e408024df01deed842a3a714e05aee11c1b17f5a23d3cd2f5084208461a3f310', '[\"*\"]', NULL, NULL, '2024-06-16 19:45:32', '2024-06-16 19:45:32'),
(46, 'App\\Models\\Users', 3, 'authToken', 'e2bb8b57798125e01f24bca1b48f8cc0c7cdab733091b6a082284bb2ec176351', '[\"*\"]', NULL, '2024-06-17 19:46:22', '2024-06-16 19:46:22', '2024-06-16 19:46:22'),
(54, 'App\\Models\\Users', 2, 'authToken', '5dffffc4133fa633670c4deb8b024a6856a8c7b3e91a48e1fbd36ca1418a3fd8', '[\"*\"]', NULL, '2024-06-30 21:13:55', '2024-06-29 21:13:55', '2024-06-29 21:13:55');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `avatar` varchar(1000) DEFAULT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `roles` int(10) UNSIGNED NOT NULL,
  `address` varchar(255) NOT NULL,
  `birthday` date DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_by` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `updated_by` int(10) UNSIGNED DEFAULT NULL,
  `status` tinyint(4) NOT NULL DEFAULT 2
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `phone`, `avatar`, `username`, `password`, `roles`, `address`, `birthday`, `email_verified_at`, `remember_token`, `created_by`, `created_at`, `updated_at`, `updated_by`, `status`) VALUES
(2, 'Cuong Le', 'letancuong2706@gmail.com', '0395542706', 'https://chuphinhthe.com/upload/product/8239-duong-4751.jpg', 'adminltc', '$2y$10$r8FPJ8tM5RAue/emMl3Qi.rH1NxXPTx4ANqgjpqEvXjbirsAlolbW', 1, '20 Tang Nhon Phu TP.Thu Duc', '2024-06-15', NULL, NULL, 1, '2024-06-15 00:48:55', '2024-06-15 00:48:55', NULL, 1),
(3, 'Cuong Le', 'badbee276@gmail.com', '0395542706', 'https://chuphinhthe.com/upload/product/8239-duong-4751.jpg', 'admintest', '$2y$10$S7iXHm1.2uoBFKjY4sVOpO5SJdm02IaIS5ZrY1m6qGRmNNByoWNw6', 1, '20 Tang Nhon Phu TP.Thu Duc', '2024-06-21', NULL, NULL, 1, '2024-06-16 19:45:32', '2024-06-16 19:45:32', NULL, 1),
(4, 'Cuong Le', 'ongmat225@gmail.com', '0395542706', 'https://chuphinhthe.com/upload/product/8239-duong-4751.jpg', 'ongmat225', '$2y$10$hiZqiiLNZIQ76ZxspR6Mv.tbRdduuduMjj/2/So2YSMN5oOtfZLn6', 1, '20 Tang Nhon Phu TP.Thu Duc', '2024-06-19', NULL, NULL, 1, '2024-06-29 19:04:47', '2024-06-29 19:04:47', NULL, 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `db_brand`
--
ALTER TABLE `db_brand`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_category`
--
ALTER TABLE `db_category`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_contact`
--
ALTER TABLE `db_contact`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_coupons`
--
ALTER TABLE `db_coupons`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `db_coupons_code_unique` (`code`);

--
-- Indexes for table `db_imagesproduct`
--
ALTER TABLE `db_imagesproduct`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_menu`
--
ALTER TABLE `db_menu`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_notification`
--
ALTER TABLE `db_notification`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_order`
--
ALTER TABLE `db_order`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_orderdetail`
--
ALTER TABLE `db_orderdetail`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_post`
--
ALTER TABLE `db_post`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_product`
--
ALTER TABLE `db_product`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_productsale`
--
ALTER TABLE `db_productsale`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_slider`
--
ALTER TABLE `db_slider`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_storage`
--
ALTER TABLE `db_storage`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_topic`
--
ALTER TABLE `db_topic`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `db_user`
--
ALTER TABLE `db_user`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `db_user_email_unique` (`email`),
  ADD UNIQUE KEY `db_user_username_unique` (`username`);

--
-- Indexes for table `email_verifications`
--
ALTER TABLE `email_verifications`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email_verifications_email_unique` (`email`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`),
  ADD UNIQUE KEY `users_username_unique` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `db_brand`
--
ALTER TABLE `db_brand`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `db_category`
--
ALTER TABLE `db_category`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=130;

--
-- AUTO_INCREMENT for table `db_contact`
--
ALTER TABLE `db_contact`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `db_coupons`
--
ALTER TABLE `db_coupons`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `db_imagesproduct`
--
ALTER TABLE `db_imagesproduct`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=266;

--
-- AUTO_INCREMENT for table `db_menu`
--
ALTER TABLE `db_menu`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `db_notification`
--
ALTER TABLE `db_notification`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `db_order`
--
ALTER TABLE `db_order`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=64;

--
-- AUTO_INCREMENT for table `db_orderdetail`
--
ALTER TABLE `db_orderdetail`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=149;

--
-- AUTO_INCREMENT for table `db_post`
--
ALTER TABLE `db_post`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `db_product`
--
ALTER TABLE `db_product`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=72;

--
-- AUTO_INCREMENT for table `db_productsale`
--
ALTER TABLE `db_productsale`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `db_slider`
--
ALTER TABLE `db_slider`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `db_storage`
--
ALTER TABLE `db_storage`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `db_topic`
--
ALTER TABLE `db_topic`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `db_user`
--
ALTER TABLE `db_user`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `email_verifications`
--
ALTER TABLE `email_verifications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
