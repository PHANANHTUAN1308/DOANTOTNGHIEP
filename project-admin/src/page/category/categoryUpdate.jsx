import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import categoryservice from "../../service/CategoryService";
import { Breadcrumbs, Button, FormControl, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";
function CategoryUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');

    const { id } = useParams("id");
    const [name, setName] = useState("");
    const [description, setDescription] = useState('');
    const [parent_id, setParentId] = useState(0);
    const [status, setStatus] = useState(1);
    const [categories, setCategories] = useState([]);
  useEffect(function () {
    (async function () {
      await categoryservice.getAll().then(function (result) {
        setCategories(result.data.data);
      });
    })();
  }, []);
    useEffect(function () {
        (async function () {
            await categoryservice.getById(id).then(function (result) {
                const tmp = result.data.data;
                setName(tmp.name)
                setDescription(tmp.description)
                setParentId(tmp.parent_id)
                setStatus(tmp.status)
            });
        })();
    }, [id]);
    //
    const Navigate = useNavigate();
    
    
    async function categoryEdit(event) {
        event.preventDefault();
        var category = new FormData();
        category.append("name", name);
        category.append("description", description);
        category.append("parent_id", parent_id);
        category.append("status", status);
        
        try{
          await categoryservice.update(category, id).then(function (res) {
            alert(res.data.message);
            Navigate('../admin/category', { replace: true });
        });
        }
        catch(error) {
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
           <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft:2, paddingRight:2, width: '100%'  }}>
           <Stack role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb"sx={{ textTransform: 'uppercase' }}>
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
    </Stack>
           <form onSubmit={categoryEdit} method="post"style={{display: isMobileView ? 'grid' : 'flex',padding:"20px"}}>
                <Stack className="part1" style={{flex:" 0 0 68%", paddingRight:20}}>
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

                </Stack>

                <Stack className="part2" style={{flex:" 0 0 30%"}}>
                <FormControl fullWidth sx={{ my: 2 }}>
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
                </Stack>


            </form>
            
           </Paper>
        </>
    );
}

export default CategoryUpdate;