import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Breadcrumbs, Button, FormControl, Grid, Input, InputLabel, MenuItem, Paper, Select, TextField, Typography, useMediaQuery } from "@mui/material";
import userservice from "../../service/UserSevice";
import { set } from "date-fns";
function UserUpdate() {

    const isMobileView = useMediaQuery('(max-width:414px)');
    const Navigate = useNavigate();
    const { id } = useParams("id");
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [address, setAddress] = useState('');
    const [country, setCountry] = useState('');
    const [birthday, setBirthday] = useState('');
    const [roles, setRoles] = useState(1);
    const [status, setStatus] = useState(1);
    useEffect(function () {
        (async function () {
            await userservice.getById(id).then(function (result) {
                const tmp = result.data.data;
                setName(tmp.name)
                setEmail(tmp.email)
                setPhone(tmp.phone)
                setUsername(tmp.username)
                setPassword(tmp.password)
                setAddress(tmp.address)
                setCountry(tmp.country)
                setBirthday(tmp.birthday)
                setRoles(tmp.roles)
                setStatus(tmp.status)
            });
        })();
    }, []);
    async function UserEdit(event) {
        event.preventDefault();
        var user = new FormData();
        const image = document.querySelector("#image");
        user.append("name", name);
        user.append("email", email);
        user.append("phone", phone);
        user.append("username", username);
        user.append("password", password);
        user.append("address", address);
        user.append("country", country);
        user.append("birthday", birthday);
        user.append("roles", roles);
        user.append("status", status);
        if (image.files.length === 0) {
            user.append("image", "");
          }
          else {
            user.append("image", image.files[0]);
          }
        try {
            await userservice.update(user,id).then(function (res) {
                alert(res.data.message);
                Navigate("../../admin/user");
            });
        } catch (error) {
            console.error(error.response.data);
        }
    }
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);
    function handleClick(event) {
        event.preventDefault();
        console.info('You clicked a breadcrumb.');
    }
    return (
        <Paper sx={{ paddingTop: 10, boxShadow: 'none', overflowX: 'hidden', paddingLeft: 2, paddingRight: 2, width: '100%' }}>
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
            <form onSubmit={UserEdit} method="post" style={{ display: isMobileView ? 'grid' : 'flex', padding: "20px" }}>
                <Grid className="part1" style={{ flex: " 0 0 68%", paddingRight: 20 }}>
                    <TextField
                        label="Tên người dùng"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        fullWidth

                        sx={{ my: 2 }}
                    />

                    <TextField
                        label="Email"
                        value={email}
                        type="email"
                        onChange={(e) => setEmail(e.target.value)}

                        fullWidth
                        sx={{ my: 2 }}
                    />
                    <TextField
                        label="Số điện thoại"
                        value={phone}
                        type="number"
                        onChange={(e) => {
                            let input = e.target.value;
                            if (input.length <= 10) {
                                setPhone(input);
                            }
                        }}

                        fullWidth
                        sx={{ my: 2 }}
                    />
                    <TextField
                        label="Địa chỉ"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}

                        fullWidth
                        sx={{ my: 2 }}
                    />
                    <TextField
                        label="Tài khoản"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}

                        fullWidth
                        sx={{ my: 2 }}
                    />
                    <TextField
                        label="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}

                        fullWidth
                        sx={{ my: 2 }}
                    />
                </Grid>

                <Grid className="part2" style={{ flex: " 0 0 30%" }}>
                    <FormControl fullWidth sx={{ my: 2 }}>
                        Vai trò
                        <InputLabel htmlFor="roles"></InputLabel>
                        <Select
                            value={roles}
                            onChange={(e) => setRoles(e.target.value)}

                        >
                            <MenuItem value={2}>Khách hàng</MenuItem>
                            <MenuItem value={1}>Quản trị</MenuItem>
                        </Select>
                    </FormControl>
                    <InputLabel htmlFor="image" enctype="multipart/form-data"
 sx={{ my: 2 }}>Hình đại diện</InputLabel>
                        <Input
                            type="file"
                            id="image"
                            fullWidth
                            
                        />
                    <InputLabel htmlFor="birthday" sx={{ my: 2 }}>Ngày sinh</InputLabel>
                        <Input
                            type="date"
                            id="birthday"
                            fullWidth
                            
                        />
                    <FormControl fullWidth sx={{ my: 2 }}>
                            Trạng thái
                            <InputLabel htmlFor="status"></InputLabel>
                            <Select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                
                            >
                                <MenuItem value={1}>Kích hoạt</MenuItem>
                                <MenuItem value={2}>Khoá</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl fullWidth sx={{ my: 2 }}>
                            Quốc gia
                            <InputLabel htmlFor="country"></InputLabel>
                            <Select
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                
                            >
                                <MenuItem value="Việt Nam">Việt Nam</MenuItem>
                                <MenuItem value="None">None</MenuItem>
                            </Select>
                        </FormControl>
                    <Button variant="contained" color="primary" type="submit">Save</Button>
                </Grid>


            </form >

        </Paper>
    );
}

export default UserUpdate;