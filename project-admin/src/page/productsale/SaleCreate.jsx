import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Breadcrumbs, Button, FormControl, Grid, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";
import productservice from "../../service/ProductService";
import saleservice from "../../service/SaleService";
function SaleCreate() {
    const isMobileView = useMediaQuery('(max-width:414px)');
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [product_id, setProductId] = useState(0);
    const [discount, setDiscount] = useState(0);
    const [status, setStatus] = useState(1);
    const [products, setProducts] = useState([]);

    async function store(event) {
        event.preventDefault();
        const productsale = {
            name,
            product_id,
            discount,
            status
        };

        try {
            const response = await saleservice.create(productsale);
            if (response && response.data) {
                navigate("/admin/product", { replace: true });
            } else {
                console.log('Invalid response or no data');
            }
        } catch (error) {
            console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);
        }
    }
    useEffect(() => {
        (async function () {
            await productservice.getAll().then((result) => {
                setProducts(result.data.data);
            });
        })();
    }, []);

    useEffect(() => {
        const selectedProduct = products.find(product => product.id === product_id);
        if (selectedProduct) {
            setName(selectedProduct.name);
        }
    }, [product_id, products]);

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
                <Grid role="presentation">
                    <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
                        {pathnames.map((name, index) => {
                            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                            const isLast = index === pathnames.length - 1;
                            return isLast ? (
                                <Typography key={name} color="textPrimary">{name}</Typography>
                            ) : (
                                <Link key={name} to={routeTo}>
                                    {name}
                                </Link>
                            );
                        })}
                    </Breadcrumbs>
                </Grid>
                <form onSubmit={store} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                    <Stack className="part1" style={{ flex: "0 0 70%", paddingRight: 20 }}>
                       
                        <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel id="product-label">Sản phẩm</InputLabel>
                        <Select
                            labelId="product-label"
                            value={product_id}
                            label="Product"
                            onChange={(e) => setProductId(e.target.value)}
                        >
                            {products.filter(product => (product.status !== 2  && product.sale === 1) || (product.status === 1  && product.sale === 0)).map((product, index) => (
                                <MenuItem key={index} value={product.id}>{product.name}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <TextField fullWidth required label="Tên sản phẩm" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
                        <TextField fullWidth required type="number" label="Discount (%)" value={discount} onChange={(e) => setDiscount(e.target.value)} sx={{ mb: 2 }} />
                    </Stack>

                    <Stack className="part2" style={{ flex: "0 0 30%" }}>
                        <FormControl fullWidth sx={{ mb: 2 }}>
                            <InputLabel id="status-label">Trạng thái</InputLabel>
                            <Select
                                labelId="status-label"
                                value={status}
                                label="Status"
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <MenuItem value={1}>Xuất bản</MenuItem>
                                <MenuItem value={0}>Không xuất bản</MenuItem>
                            </Select>
                        </FormControl>
                        <Button sx={{ mt: 2 }} variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>
                </form>
            </Paper>
        </>
    );
}

export default SaleCreate;

