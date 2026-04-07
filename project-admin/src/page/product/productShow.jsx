import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Button, Typography, Card, CardContent, CardMedia, Grid, Breadcrumbs, Container, Paper, styled } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import Carousel from 'react-material-ui-carousel';
import { urlImage } from '../../config';
import productservice from '../../service/ProductService';
import categoryservice from "../../service/CategoryService";
import brandservice from "../../service/BrandService";
import { format } from 'date-fns';


const StyledLink = styled(Link)(({ theme }) => ({
    color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
    textDecoration: "none"
  }));
  
function ProductShow() {
    const { id } = useParams("id");
    const [product, setProduct] = useState([]);
    const [category, setCategory] = useState();
    const [statusDelete, setStatusDelete] = useState([]);
    const [brand, setBrand] = useState();

        const fetchProductData = async () => {
            try {
                const productResponse = await productservice.getById(id);
                const productData = productResponse.data.data;
                setProduct(productData);

                if (productData.category_id) {
                    const categoryResponse = await categoryservice.getById(productData.category_id);
                    setCategory(categoryResponse.data.data.name);
                }

                if (productData.brand_id) {
                    const brandResponse = await brandservice.getById(productData.brand_id);
                    setBrand(brandResponse.data.data.name);
                }
            } catch (error) {
                console.error('Error fetching product data:', error);
            }
            
        };

        useEffect(() => {
            fetchProductData();
          }, [id]);
          const productDelete = (id) => {
            productservice.remove(id)
              .then(res => {
                setStatusDelete(res.data.data.id);
                alert(res.data.message);
                fetchProductData();
                window.location.href = ("/admin/product");
              })
              .catch(error => {
                console.error('Error deleting product:', error);
              });
        };
        

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    const formatDate = (date) => {
        const parsedDate = new Date(date);
        return isNaN(parsedDate) ? 'Invalid Date' : format(parsedDate, 'dd/MM/yyyy');
    };
 
    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }
    return (
        <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
            <Grid container onClick={handleClick}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            return isLast ? (
              <Typography key={name} color="textPrimary">{name}</Typography>
            ) : (
              <StyledLink key={name} to={routeTo}>
                {name}
              </StyledLink>
            );
          })}
        </Breadcrumbs>
            </Grid>
            <Container sx={{ paddingY: 5, px: { xs: 2, md: 4, lg: 6 } }}>
                <Typography variant="h4" gutterBottom textAlign="center" color="primary">Chi tiết sản phẩm</Typography>
                <Grid container spacing={4} justifyContent="center">
                    <Grid item xs={12} md={6}>
                        <Carousel>
                            {product.images && product.images.map((img, index) => (
                                <Card key={index}>
                                    <CardMedia
                                        component="img"
                                        image={urlImage + 'product/' + img.image}
                                        alt={product.name}
                                        style={{ maxHeight: '400px' }}
                                    />
                                </Card>
                            ))}
                        </Carousel>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card variant="outlined">
                            <CardContent>
                                <Typography variant="h5" component="div">{product.name}</Typography>
                                <Typography sx={{ mb: 1.5 }} color="text.secondary">Thương hiệu: {brand}</Typography>
                                <Typography sx={{ mb: 1.5 }} color="text.secondary">Danh mục: {category}</Typography>
                                <Typography sx={{ mb: 1.5 }} color="text.secondary">Số lượng còn lại: {product.qty}</Typography>
                                <Typography variant="body2" sx={{ mb: 1.5 }}>Giá: {product.price} VNĐ</Typography>
                                {product.sale && (
                                    <>
                                        <Typography variant="body2">Khuyến mãi: {product.discount} %</Typography>
                                        <Typography variant="body2">Giá Khuyến mãi: {product.price_sale} VNĐ</Typography>
                                    </>
                                )}
                                <Typography variant="body2">Trạng thái: {product.status === 1 ? 'Xuất bản' : 'Không xuất bản'}</Typography>
                                <Typography variant="body2">Ngày tạo: {formatDate(product.created_at)}</Typography>
                                <Typography variant="body2">Cập nhật gần đây nhất: {formatDate(product.updated_at)}</Typography>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    {product.description && product.description.length > 100 ? `${product.description.substring(0, 100)}...` : product.description}
                                </Typography>
                                <Typography variant="body2">
                                    {product.detail && product.detail.length > 100 ? `${product.detail.substring(0, 100)}...` : product.detail}
                                </Typography>

                                <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
                                    <Button
                                        component={Link}
                                        to="/admin/product"
                                        variant="contained"
                                        color="success"
                                        size="small"
                                        sx={{ marginRight: 2 }}
                                    >
                                        Trở về
                                    </Button>
                                    <Button
                                        component={Link}
                                        to={`/admin/product/update/${product.id}`}
                                        variant="contained"
                                        color="primary"
                                        size="small"
                                        sx={{ marginRight: 2 }}
                                        startIcon={<EditIcon />}
                                    >
                                        Sửa
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="error"
                                        size="small"
                                        to="/admin/product"
                                        onClick={() => productDelete(product.id)}
                                        startIcon={<DeleteIcon />}
                                    >
                                        Xoá
                                    </Button>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
                    {product.images && product.images.map((img, index) => (
                        <Grid item xs={6} md={3} key={index}>
                            <Card>
                                <CardMedia
                                    component="img"
                                    height="140"
                                    image={urlImage + 'product/' + img.image}
                                    alt={product.name}
                                />
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Paper>
    );
}

export default ProductShow;

