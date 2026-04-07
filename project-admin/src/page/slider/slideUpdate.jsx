import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import sliderservice from "../../service/SliderService";
import { Breadcrumbs, Button, FormControl, Input, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";

function SliderUpdate() {
    const isMobileView = useMediaQuery('(max-width:414px)');
    const navigate = useNavigate();
    const { id } = useParams("id");
    const [name, setName] = useState('');
    const [position, setPosition] = useState(0);
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState(1);

    useEffect(() => {
        (async function () {
            const result = await sliderservice.getById(id);
            const data = result.data.data;
            setName(data.name);
            setPosition(data.position);
            setDescription(data.description);
            setStatus(data.status);
        })();
    }, [id]);

    async function sliderEdit(event) {
        event.preventDefault();
        const image = document.querySelector("#image");
        var slider = new FormData();
        slider.append("name", name);
        slider.append("position", position);
        slider.append("description", description);
        slider.append("status", status);
        if (image.files.length === 0) {
            slider.append("image", "");
          }
          else {
            slider.append("image", image.files[0]);
          }

        await sliderservice.update(slider, id).then((res) => {
            alert(res.data.message);
            navigate("../../admin/slider", { replace: true });
        });
    
    }

    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <>
            <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
                <Stack role="presentation" onClick={handleClick}>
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
                </Stack>
                <form onSubmit={sliderEdit} method="post" encType="multipart/form-data" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                    <Stack className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                        <TextField
                            label="Tên"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                        <TextField
                            label="Mô tả"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            multiline
                            rows={4}
                            fullWidth
                            sx={{ my: 2 }}
                        />
                    </Stack>
                    <Stack className="part2" style={{ flex: " 0 0 30%" }}>
                    <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="position">Vị trí</InputLabel>
                            <Select
                                labelId="position"
                                value={position}
                                label="position"
                                onChange={(e) => setPosition(e.target.value)}
                            >
                                <MenuItem value={0}>Trang quảng cáo</MenuItem>
                                <MenuItem value={1}>Trang bìa chính</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl fullWidth sx={{ my: 2 }}>Hình ảnh
                        <InputLabel htmlFor="image" enctype="multipart/form-data"
                        sx={{ my: 2 }}></InputLabel>
                        <Input
                            type="file"
                            id="image"
                            fullWidth
                             name="image"
                            sx={{ my: 2 }}
                        /> </FormControl>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            <InputLabel id="status">Trạng thái</InputLabel>
                            <Select
                                labelId="status"
                                value={status}
                                label="Status"
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <MenuItem value={1}>Xuất bản</MenuItem>
                                <MenuItem value={0}>Không xuất bản</MenuItem>
                            </Select>
                        </FormControl>
                        <Button variant="contained" color="primary" type="submit">Save</Button>
                    </Stack>
                </form>
            </Paper>
        </>
    );
}

export default SliderUpdate;

