import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import menuservice from "../../service/MenuService";
import { Breadcrumbs, Button, FormControl, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography, useMediaQuery } from "@mui/material";
function MenuUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');
    const { id } = useParams("id");
    const [name, setName] = useState("");
    const [link, setLink] = useState('');
    const [table_id, setTableId] = useState(1);
    const [parent_id, setParentId] = useState(0);
    const [content, setContent] = useState("");
    const [status, setStatus] = useState(1);
    const [menus, SetMenus] = useState([]);
    useEffect(function () {
        (async function () {
            await menuservice.getById(id).then(function (result) {

                const tmp = result.data.data;
                setName(tmp.name)
                setLink(tmp.link)
                setStatus(tmp.status)
                setContent(tmp.content)
                setParentId(tmp.parent_id)
                setTableId(tmp.table_id)
                setStatus(tmp.status)


            });
        })();
    }, []);
    //
    const Navigate = useNavigate();
    async function menuEdit(event) {
        event.preventDefault();
        var menu = new FormData();
        menu.append("name", name);
        menu.append("link", link);
        menu.append("table_id", table_id);
        menu.append("parent_id", parent_id);
        menu.append("content", content);
        menu.append("status", status);
        try {
            const response = await menuservice.update(menu, id);
            if (response && response.data) {
                alert(response.data.message);
                Navigate("../admin/menu", { replace: true });

            } else {
                console.log('Invalid response or data is undefined');
            }
        } catch (error) {
            console.error(error.response.data);
            const errorMessage = error.response.data.message
            alert(errorMessage);
            
        }
    };
    useEffect(
        function () {
            (async function () {
                await menuservice.getAll().then(function (result) {
                    SetMenus(result.data.data);
                });
            })();
        },
        []);
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }

    return (
        <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>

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
            <form onSubmit={menuEdit} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                <Stack className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                    <TextField
                        label="Tên điều hướng"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth

                        sx={{ my: 2 }}
                    />

                    <TextField
                        label="Đường dẫn"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}

                        fullWidth
                        sx={{ my: 2 }}
                    />
                    <TextField
                        label="Nội dung"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}

                        multiline
                        rows={4}
                        fullWidth
                        sx={{ my: 2 }}
                    />
                </Stack>
                <Stack className="part2" style={{ flex: " 0 0 30%" }}>
                    <FormControl fullWidth sx={{ my: 2 }}>
                        <InputLabel htmlFor="table_id"></InputLabel>
                        <Select
                            value={table_id}
                            onChange={(e) => setTableId(e.target.value)}

                        >
                            <MenuItem value="1">Trang Người Dùng</MenuItem>
                            <MenuItem value="2">Trang Quản Trị</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControl fullWidth sx={{ my: 2 }}>
                        <InputLabel id="parent_id">Theo sau</InputLabel>
                        <Select
                            labelId="parent_id"
                            value={parent_id}
                            label="Theo sau"
                            onChange={(e) => setParentId(e.target.value)}

                        >
                            <MenuItem value={0}><Link style={{ textDecoration: "none"}} to="/admin/menu/create">Thêm điều hướng</Link></MenuItem>
                            {menus.map((menu, index) => (
                                <MenuItem key={index} value={menu.id}>{menu.name}</MenuItem>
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
                            <MenuItem value="1">Xuất bản</MenuItem>
                            <MenuItem value="2">Không xuất bản</MenuItem>
                        </Select>
                    </FormControl>
                    <Button variant="contained" color="primary" type="submit">Save</Button>
                </Stack>


            </form >


        </Paper>

    );
}

export default MenuUpdate;