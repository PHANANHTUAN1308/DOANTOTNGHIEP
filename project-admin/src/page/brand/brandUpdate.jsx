import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import brandservice from "../../service/BrandService";
import { Breadcrumbs, Button, FormControl, Input, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, styled, useMediaQuery } from "@mui/material";
function BrandUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');

    const { id } = useParams("id");
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState(1);
    useEffect(function () {
        (async function () {
            await brandservice.getById(id).then(function (result) {
                const tmp = result.data.data;
                setName(tmp.name)
                setDescription(tmp.description)             
                setStatus(tmp.status)
            });
        })();
    }, []);
    //
    const Navigate = useNavigate();
    async function BrandEdit(event) {
        event.preventDefault();
        const image = document.querySelector("#image");
        var brand = new FormData();
        brand.append("name", name);
        brand.append("description", description);
        brand.append("status", status);
        if (image.files.length === 0) {
            brand.append("image", "");
          }
          else {
            brand.append("image", image.files[0]);
          }
        try{
            await brandservice.update(brand, id).then(function (res) {
                alert(res.data.message);
                Navigate('/admin/brand', { replace: true });
            });
    
        }
        catch (error) {
            console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);
        }
    }
    const StyledLink = styled(Link)(({ theme }) => ({
        color: theme.palette.mode === 'dark' ? '#ffffff' : '#000000',
        textDecoration: "none"
      }));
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
           <form onSubmit={BrandEdit} method="post"style={{display: isMobileView ? 'grid' : 'flex',padding:"20px"}}>
                <Stack className="part1" style={{flex:" 0 0 68%", paddingRight:20}}>
                    <TextField
                    label="Tên thương hiệu"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    fullWidth
                    
                    sx={{ my: 2 }}
                />

                <TextField
                    label="Miêu tả"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    
                    fullWidth
                    multiline
                    rows={4}
                    sx={{ my: 2 }}
                />

                </Stack>

                <Stack className="part2" style={{flex:" 0 0 30%"}}>
                        
                        <InputLabel htmlFor="image" enctype="multipart/form-data"
 sx={{ my: 2 }}>Hình đại diện</InputLabel>
                        <Input
                            type="file"
                            id="image"
                            fullWidth
                            
                        />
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


            </form >
            
           </Paper>
        </>
    );
}

export default BrandUpdate;