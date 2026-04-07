import React, { useEffect, useState } from "react";
import { Breadcrumbs, Button, Card, Stack, Grid, Typography, List, ListItem, ListItemText, Avatar, Divider, Container } from "@mui/material";
import { Link, useLocation, useParams } from "react-router-dom";
import orderservice from "../../service/OrderService";
import userservice from "../../service/UserSevice";
import productservice from "../../service/ProductService";
import orderdetailservice from "../../service/OrderdetailService";
import ReplyIcon from '@mui/icons-material/Reply';
import { format } from 'date-fns';
import { urlImage } from "../../config";

function OrderDetail() {
    const [order, setOrder] = useState({});
    const [user, setUser] = useState({});
    const [orderDetails, setOrderDetails] = useState([]);
    const [status_delete, setStatus_delete] = useState([]);
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    const { id } = useParams();
    // const subtotal = orderDetails.reduce((total, detail) => total + (detail.qty * detail.price), 0);

    useEffect(() => {
        async function fetchData() {
            try {
                const orderResponse = await orderservice.getById(id);
                const orderData = orderResponse.data.data;
                setOrder(orderData);

                const userResponse = await userservice.getById(orderData.user_id);
                setUser(userResponse.data.data);

                const orderDetailsResponse = await orderdetailservice.getById(id);
                const orderDetailsData = orderDetailsResponse.data.data;
                setOrderDetails(orderDetailsData);

                const updatedOrderDetails = await Promise.all(orderDetailsData.map(async detail => {
                    const productResponse = await productservice.getById(detail.product_id);
                    return {
                        ...detail,
                        productName: productResponse.data.data.name,
                        productImg: productResponse.data.data.image
                    };
                }));
                setOrderDetails(updatedOrderDetails);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        fetchData();
    }, [id, status_delete]);

    const formatDate = (date) => {
        const parsedDate = Date.parse(date);
        if (!isNaN(parsedDate)) {
            return format(new Date(parsedDate), 'dd/MM/yyyy');
        }
        return "Invalid Date";
    };

    const formatNumberWithCommas = (number) => {
        if (number === undefined || number === null) {
            return "0"; // or any default value that makes sense
        }
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    return (
        <Container maxWidth='xl' sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', width: '100%', paddingLeft: 2, paddingRight: 2 }}>
            <Stack role="presentation" onClick={(event) => event.preventDefault()}>
                <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase', padding: 1, borderRadius: 2, boxShadow: 1 }}>
                    {pathnames.map((name, index) => {
                        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                        const isLast = index === pathnames.length - 1;
                        return isLast ? (
                            <Typography key={name} color="textPrimary">{name}</Typography>
                        ) : (
                            <Link key={name} to={routeTo}>{name}</Link>
                        );
                    })}
                </Breadcrumbs>
            </Stack>
            <Typography variant="h4" color="primary" style={{ textAlign: "center", marginBottom: 20, padding:20 }}>Chi Tiết Đơn Hàng</Typography>
            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Stack sx={{ background:'#00c8fa', padding:2 }} >
                        <Typography variant="h6">
                            Thông tin đơn hàng
                        </Typography>
                    </Stack>
                    <Card sx={{ padding: 2, marginBottom: 2, boxShadow: 3 }}>
                        <List>
                            <ListItem>
                                <ListItemText primary="Mã đơn hàng" secondary={order.name} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Ngày tạo" secondary={order.created_at && formatDate(order.created_at)} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Ghi chú" secondary={order.note || 'Không có ghi chú nào'} />
                            </ListItem>
                        </List>
                    </Card>
                    <Stack sx={{ background:'#00c8fa', padding:2 }}>
                        <Typography variant="h6">
                            Thông tin sản phẩm
                        </Typography>
                    </Stack>
                    <Card sx={{ padding: 2, marginBottom: 2, boxShadow: 3 }}>
                        {orderDetails.map((detail, index) => (
                            <Grid key={index}>
                                <Stack direction="row" alignItems="center" spacing={2}>
                                    <Avatar alt={detail.productName} src={urlImage + 'product/' + detail.productImg} />
                                    <Typography variant="body1" style={{ whiteSpace: 'nowrap', overflow: 'hidden',
                                    textOverflow: 'ellipsis', maxWidth: '20ch' }}>{detail.productName}</Typography>
                                    <Typography variant="body4">Size: {detail.size}</Typography>
                                    <Typography variant="body4">Số lượng: {detail.qty}</Typography>
                                    <Typography variant="body4
                                    .3">
                                        Giá: {formatNumberWithCommas(detail.price * detail.qty)} đ
                                    </Typography>
                                </Stack>
                                {index < orderDetails.length - 1 && <Divider sx={{ my: 2 }} />}
                            </Grid>
                        ))}
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Stack sx={{ background:'#00c8fa', padding:2 }}>
                        <Typography variant="h6">
                           Thông tin khách hàng
                        </Typography>
                    </Stack>
                    <Card sx={{ padding: 2, marginBottom: 2, boxShadow: 3 }}>
                        <List>
                           <ListItem>
                                <ListItemText primary="Customer Name" secondary={user.name} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Email" secondary={user.email} />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Phone Number" secondary={user.phone} />
                            </ListItem>
                        </List>
                    </Card>
                    <Stack sx={{ background:'#00c8fa', padding:2 }}>
                        <Typography variant="h6">
                            Tạm tính
                        </Typography>
                    </Stack>
                    <Card sx={{ padding: 2, marginBottom: 2, boxShadow: 3 }}>
                        <List>
                            <ListItem>
                                <ListItemText primary="Tổng tiền" secondary={formatNumberWithCommas(order.totalprice) + " đ"} />
                            </ListItem>
                        </List>
                    </Card>
                    <Stack direction="row" justifyContent="flex-end" spacing={2}>
                        <Button 
                            variant="contained" 
                            color="success" 
                            size="small" 
                            component={Link} 
                            to="/admin/order">
                            <ReplyIcon />
                            Trở về
                        </Button>
                    </Stack>
                </Grid>
            </Grid>
        </Container>
    );
}

export default OrderDetail;
