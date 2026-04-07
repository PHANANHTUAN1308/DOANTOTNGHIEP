import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import storageservice from "../../service/StorageService";
import categoryservice from "../../service/CategorySevice";
import brandservice from "../../service/BrandSevice";
import { Breadcrumbs, Button, FormControl, FormLabel, Input, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";
function StorageUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');

    const { id } = useParams("id");
    const [name, setName] = useState("");
    const [qty, setQty] = useState(0);
    const [category_id, setCategoryId] = useState(0);
    const [brand_id, setBrandId] = useState(0);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    useEffect(function () {
        (async function () {
            await storageservice.getById(id).then(function (result) {
                const tmp = result.data.data;
                setName(tmp.name)
                setQty(tmp.qty)
                setCategoryId(tmp.category_id)
                setBrandId(tmp.brand_id)
               
            });
        })();
    }, []);
    //
    const navigate = useNavigate();
    useEffect(function () {
        (async function () {
            await categoryservice.getAll().then(function (result) {
                setCategories(result.data.data);
            });
        })();
    }, []);

    useEffect(function () {
        (async function () {
            await brandservice.getAll().then(function (result) {
                setBrands(result.data.data);
            });
        })();

    }, []);


    async function storageEdit(event) {
        event.preventDefault();
        var storage = new FormData();
        storage.append("name", name);
        storage.append("qty", qty);
        storage.append("category_id", category_id);
        storage.append("brand_id", brand_id);
        try{
           await storageservice.update(storage, id).then(function (res) {
            alert(res.data.message);
            navigate('../../admin/storage', { replace: true });
        }); 
        }
        catch (error) {
            console.error(error.response.data);
                const errorMessage = error.response.data.message
                alert(errorMessage);}
    }

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }} >
                <Stack role="presentation" onClick={handleClick}>
                    <Breadcrumbs aria-label="breadcrumb" sx={{ textTransform: 'uppercase' }}>
                        {pathnames.map((name, index) => {
                            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                            const isLast = index === pathnames.length - 2;
                            return isLast ? (
                                <Typography key={name} color="textPrimary">{name}</Typography>
                            ) : (
                                <Link key={name} to={routeTo}>
                                    {name}
                                </Link>
                            );
                        })}
                    </Breadcrumbs>
                </Stack>
                <form onSubmit={storageEdit} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                    <Stack className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                        <TextField
                            label="Tên sản phẩm"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            fullWidth
                            
                            sx={{ my: 2 }}
                        />

                        <TextField
                            label="Số lượng"
                            value={qty}
                            type="number"
                            onChange={(e) => setQty(e.target.value)}
                            
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        </Stack>

                    <Stack className="part2" style={{ flex: " 0 0 30%" }}>
                        
                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="parent_id">Danh mục</InputLabel>
                            <Select
                                labelId="parent_id"
                                value={category_id}
                                label="Danh mục"
                                onChange={(e) => setCategoryId(e.target.value)}
                                
                            >
                                <MenuItem value={0}><Link style={{ textDecoration: "none", color: "#000", }} to="/admin/category/create">Thêm danh mục</Link></MenuItem>
                                {categories.map((cat, index) => (
                                    <MenuItem key={index} value={cat.id}>{cat.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="brand_id">Thương hiệu</InputLabel>
                            <Select
                                labelId="brand_id"
                                value={brand_id}
                                label="Thương hiệu"
                                onChange={(e) => setBrandId(e.target.value)}
                                
                            >
                                <MenuItem value={0}><Link style={{ textDecoration: "none", color: "#000", }} to="/admin/brand/create">Thêm thương hiệu</Link></MenuItem>
                                {brands.map((cat, index) => (
                                    <MenuItem key={index} value={cat.id}>{cat.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>


                </form >

            </Paper>
        </>
    );
}

export default StorageUpdate;