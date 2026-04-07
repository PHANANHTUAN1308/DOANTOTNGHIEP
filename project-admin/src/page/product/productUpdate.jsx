import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import productservice from "../../service/ProductService";
import categoryservice from "../../service/CategoryService";
import brandservice from "../../service/BrandService";
import HideImageIcon from '@mui/icons-material/HideImage';
import CloseIcon from '@mui/icons-material/Close';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Box, Breadcrumbs, Button, FormControl, Input, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, styled, useMediaQuery } from "@mui/material";

const StyledLink = styled(Link)(({ theme }) => ({
    color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
    textDecoration: "none"
  }));
  
function ProductUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');

    const { id } = useParams("id");
    const [name, setName] = useState("");
    const [qty, setQty] = useState('');
    const [category_id, setCategoryId] = useState('');
    const [brand_id, setBrandId] = useState('');
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [sale, setSale] = useState(0);
    const [price, setPrice] = useState(0);
    const [detail, setDetail] = useState('');
    const [metakey, setMetakey] = useState("");
    const [description, setDescription] = useState("");
    const [metadesc, setMetadesc] = useState("");
    const [images, setImages] = useState([]);
    const [status, setStatus] = useState(1);
    useEffect(function () {
        (async function () {
            await productservice.getById(id).then(function (result) {
                const tmp = result.data.data;
                setName(tmp.name)
                setQty(tmp.qty)
                setCategoryId(tmp.category_id)
                setBrandId(tmp.brand_id)
                setSale(tmp.sale)
                setPrice(tmp.price)
                setDetail(tmp.detail)
                setMetakey(tmp.metakey)
                setMetadesc(tmp.metadesc)
                setDescription(tmp.description)
                setStatus(tmp.status)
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


    async function productEdit(event) {
        event.preventDefault();
        const image = document.querySelector("#image");
        var product = new FormData();
        event.preventDefault();
        if (images.length !== 4) {
            alert("Vui lòng tải lên chính xác 4 hình ảnh cho sản phẩm.");
            return;
        }
        product.append("name", name);
        product.append("qty", qty);
        product.append("category_id", category_id);
        product.append("brand_id", brand_id);
        product.append("price", price);
        product.append("sale", 0);
        product.append("detail", detail);
        product.append("metakey", metakey);
        product.append("metadesc", metadesc);
        product.append("description", description);
        product.append("status", status);
        for (let i = 0; i < image.files.length; i++) {
            product.append('images[]', image.files[i]);
        }
        try{
            await productservice.update(product, id).then(function (res) {
                alert(res.data.message);
                navigate('../../admin/product', { replace: true });
            });
        }
        catch (error) {console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);}
        
    }
    function handleImagePreview(event) {
        const files = Array.from(event.target.files);
        const newImagePreviews = files.map(file => ({ preview: URL.createObjectURL(file), file }));
        const combinedImages = [...images, ...newImagePreviews].slice(0, 4);
        setImages(combinedImages);
        const imageInput = document.querySelector("#image");
        const dataTransfer = new DataTransfer();
        combinedImages.forEach(image => {
            dataTransfer.items.add(image.file);
        });
        imageInput.files = dataTransfer.files;
    }
    
    
    function handleRemoveImage(index) {
        const newImages = images.filter((_, imgIndex) => imgIndex !== index);
        setImages(newImages);
        const imageInput = document.querySelector("#image");
        const dataTransfer = new DataTransfer();
        newImages.forEach(image => {
            dataTransfer.items.add(image.file);
        });
        imageInput.files = dataTransfer.files;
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
                </Stack>
                <form onSubmit={productEdit} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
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
                        <TextField
                            label="Thông tin sản phẩm"
                            value={detail}
                            onChange={(e) => setDetail(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Mô tả chi tiết"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Từ khóa"
                            value={metakey}
                            onChange={(e) => setMetakey(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Mô tả"
                            value={metadesc}
                            onChange={(e) => setMetadesc(e.target.value)}
                            
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        /></Stack>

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
                        <FormControl fullWidth sx={{ my: 2 }}>Hình đại diện
    <InputLabel htmlFor="image" enctype="multipart/form-data" sx={{ my: 2 }}></InputLabel>
    <Input
        type="file"
        id="image"
        fullWidth
        onChange={handleImagePreview}
        inputProps={{ multiple: true }}
    />
    <Stack direction='row' spacing={1} xs={12} sx={{ paddingTop: 2 }}>
        {images.length > 0 ? (
            images.map((image, index) => (
                <Box key={index} sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    width: 100,
                    height: 100,
                    border: '1px solid',
                    borderRadius: 4,
                    padding: 1,
                    marginBottom: 1,
                    textAlign: 'center'
                }}>
                    <img src={image.preview} alt={`preview ${index}`} style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: 4
                    }} />
                    <CloseIcon onClick={() => handleRemoveImage(index)} sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        cursor: 'pointer',
                        color: 'black',
                        background: 'white',
                        borderRadius: '50%'
                    }} />
                </Box>
            ))
        ) : (
            [...Array(1).keys()].map((index) => (
                <Box key={index} sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 100,
                    height: 100,
                    border: '1px solid',
                    borderRadius: 4,
                    padding: 1,
                    marginBottom: 1,
                    textAlign: 'center'
                }}>
                    <HideImageIcon sx={{ width: 50, height: 50, marginBottom: 1 }} />
                    <Typography fontSize={10}>Image Not Available</Typography>
                </Box>
            ))
        )}
        {images.length > 0 && images.length < 4 && (
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                width: 100,
                height: 100,
                border: '1px solid',
                borderRadius: 4,
                padding: 1,
                marginBottom: 1,
                textAlign: 'center',
                cursor: 'pointer'
            }} onClick={() => document.querySelector("#image").click()}>
                <AddCircleOutlineIcon sx={{ width: 50, height: 50 }} />
                <Typography fontSize={10}>Add Image</Typography>
            </Box>
        )}
    </Stack>
</FormControl>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            Trạng thái
                            <InputLabel htmlFor="status"></InputLabel>
                            <Select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                
                            >
                                <MenuItem value={1}>Xuất bản</MenuItem>
                                <MenuItem value={0}>Không xuất bản</MenuItem>
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>


                </form >

            </Paper>
        </>
    );
}

export default ProductUpdate;