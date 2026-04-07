
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import categoryservice from "../../service/CategoryService";
import { Breadcrumbs, Button, FormControl, Grid, InputLabel, MenuItem, Paper, Select, TextField, Typography, useMediaQuery } from "@mui/material";

function CategoryCreate() {
    const isMobileView = useMediaQuery('(max-width:414px)');
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [parent_id, setParentId] = useState(0);
    const [status, setStatus] = useState(1);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        (async function () {
            const result = await categoryservice.getAll();
            setCategories(result.data.data);
        })();
    }, []);

    async function categoryStore(event) {
        event.preventDefault();
        const category = new FormData();
        category.append("name", name);
        category.append("description", description);
        category.append("parent_id", parent_id);
        category.append("status", status);

        try {
            const res = await categoryservice.create(category);
            alert(res.data.message);
            navigate("../../admin/category");
        } catch (error) {
            console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);
        }
    }

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft:2, paddingRight:2, width: '100%' }}>
                <Grid role="presentation" onClick={handleClick}>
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
                <form onSubmit={categoryStore} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                    <Grid className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                        <TextField
                            label="Tên danh mục"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            fullWidth
                            
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Miêu tả"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            
                            multiline
                            fullWidth
                            rows={4}
                            sx={{ my: 2 }}
                        />
                    </Grid>
                    <Grid className="part2" style={{ flex: " 0 0 30%" }}>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            Danh mục cha
                            <InputLabel id="parent_id">Danh mục</InputLabel>
                            <Select
                                labelId="parent_id"
                                value={parent_id}
                                label="Danh mục cha"
                                onChange={(e) => setParentId(e.target.value)}
                                
                            >
                                <MenuItem value={0}>Không</MenuItem>
                                {categories.map((cat, index) => (
                                    <MenuItem key={index} value={cat.id}>{cat.name}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            Trạng thái
                            <InputLabel htmlFor="status"></InputLabel>
                            <Select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                
                            >
                                <MenuItem value={1}>Xuất bản</MenuItem>
                                <MenuItem value={2}>Không xuất bản</MenuItem>
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Grid>
                </form>
            </Paper>
        </>
    );
}

export default CategoryCreate;

  