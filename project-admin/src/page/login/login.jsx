import React, { useState } from 'react';
import auth from '../../service/AuthService';
import { TextField, Button, Grid, Paper, Typography } from '@mui/material';

const Login = () => {
    const [username, setUser] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await auth.login({ username, password });
            console.log('Đăng nhập thành công', response.data);
            localStorage.setItem('authToken', response.data.token);
            setError(null);
            window.location.href=('/admin'); 
        } catch (error) {
            console.error('Đã có một lỗi truy cập', error);
            const message = error.response?.data?.message || 'Tài khoản hoặc mật khẩu không hợp lệ.';
            setError(message);
        }
    };
    function handleto (){
        window.location.href = ('/registeradmin');
    }
    return (
        <Grid container justifyContent="center" alignItems="center" style={{ height: '100vh', width:'100%',background: `url('https://unblast.com/wp-content/uploads/2021/01/Space-Background-Image-8.jpg')` }}>
            <Grid item xs={12} sm={8} md={6} lg={4}>
                <Paper elevation={3} style={{ padding: 20 }}>
                    <Typography variant="h5" gutterBottom>Đăng nhập</Typography>
                    {error && <Typography color="error">{error}</Typography>}
                    <form onSubmit={handleLogin}>
                        <TextField
                            type="text"
                            label="Tài khoản"
                            variant="outlined"
                            fullWidth
                            value={username}
                            onChange={(e) => setUser(e.target.value)}
                            required
                            margin="normal"
                        />
                        <TextField
                            type="password"
                            label="Password"
                            variant="outlined"
                            fullWidth
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            margin="normal"
                        />
                        <Button type="submit" variant="contained" color="primary" fullWidth style={{ marginTop: 20 }}>
                            Đăng nhập
                        </Button>
                        <Button  variant="contained" color="warning" onClick={handleto} fullWidth style={{ marginTop: 20 }}>
                            Đăng ký
                        </Button>
                    </form>
                </Paper>
            </Grid>
        </Grid>
    );
};

export default Login;
