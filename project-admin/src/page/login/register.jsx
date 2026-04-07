import React, { useState } from 'react';
import auth from '../../service/AuthService';
import { Paper, TextField, Button, Stack, Typography, Box, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        avatar: '',
        username: '',
        password: '',
        address: '',
        roles:1,
        birthday: '',
        status: 1,
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await auth.register(formData);
            setMessage('Đăng ký thành công! Một email xác nhận đã được gửi đến bạn.');
            setTimeout(() => {
                navigate(`/verify-email`);
            }, 2000); 
    
        } catch (error) {
            console.error('Đã có lỗi xảy ra khi đăng ký', error);
            setMessage('Đăng ký thất bại. Vui lòng thử lại sau.');
        }
    };
    
    function handleto (){
        window.location.href = ('/loginadmin');
    }

    return (
        <Grid container justifyContent="center" alignItems="center" style={{ height: '100%',bottom:0, width:'100%',background: `url('https://unblast.com/wp-content/uploads/2021/01/Space-Background-Image-8.jpg')` }}>
            <Grid item xs={12} md={6} sx={{p: 10,}}>
                <Paper elevation={3} style={{ padding: 20 }} >
                <Typography variant="h5" textAlign="center" gutterBottom>Đăng ký</Typography>
                <form onSubmit={handleSubmit}>
                <Stack spacing={2} direction={"row"} sx={{justifyContent:'center', pt:2}}>
                <Stack md={6} spacing={3}>
                    <TextField
                        label="Họ và tên"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        label="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        label="Số điện thoại"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type='number'
                        required
                    />
                    <TextField
                        label="URL ảnh đại diện"
                        name="avatar"
                        value={formData.avatar}
                        onChange={handleChange}
                    />
                    </Stack>
                    <Stack md={6} spacing={3}>
                    <TextField
                        label="Tên đăng nhập"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        label="Mật khẩu"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        label="Địa chỉ"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        label="Ngày sinh"
                        name="birthday"
                        type="date"
                        value={formData.birthday}
                        onChange={handleChange}
                        required
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />
                </Stack>
                    </Stack>
                <Button variant="contained" type="submit" fullWidth style={{ marginTop: 20 }}>
                Đăng ký
                </Button>
                <Button  variant="contained" color="warning" onClick={handleto} fullWidth style={{ marginTop: 20 }}>
                            Đăng nhập
                        </Button>
                {message && <Typography color="primary" sx={{ mt: 2 }}>{message}</Typography>}
            </form>
            </Paper>
            </Grid>
        </Grid>
    );
};

export default Register;
