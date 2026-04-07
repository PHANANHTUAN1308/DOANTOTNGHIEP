import React, { useState, useEffect } from 'react';
import { AppBar as MuiAppBar, Toolbar, IconButton, Typography, Box, Button, Avatar, Stack } from '@mui/material';
import { Menu as MenuIcon, AccountCircle, Brightness4, Brightness7 } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import LogoutIcon from '@mui/icons-material/Logout';
import Badge from '@mui/material/Badge';
import auth from '../service/AuthService'; // Import the auth service

const AppBar = styled(MuiAppBar, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme, open }) => ({
        zIndex: theme.zIndex.drawer + 1,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        ...(open && {
            marginLeft: 240,
            width: `calc(100% - ${240}px)`,
            transition: theme.transitions.create(['width', 'margin'], {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.enteringScreen,
            }),
        }),
    }),
);
const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
      backgroundColor: '#44b700',
      color: '#44b700',
      boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
      '&::after': {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        animation: 'ripple 1.2s infinite ease-in-out',
        border: '1px solid currentColor',
        content: '""',
      },
    },
    '@keyframes ripple': {
      '0%': {
        transform: 'scale(.8)',
        opacity: 1,
      },
      '100%': {
        transform: 'scale(2.4)',
        opacity: 0,
      },
    },
  }));
  const AppBarComponent = ({ open, handleDrawerOpen, handleDarkModeToggle, dark }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        setIsLoggedIn(!!token);
    }, []);

    const handleLogout = async () => {
        const token = localStorage.getItem('authToken');
        if (token) {
            try {
                await auth.logout(token);
                localStorage.removeItem('authToken');
                setIsLoggedIn(false);
                window.location.href = ('/admin');
            } catch (error) {
                console.error('Đã có lỗi khi đăng xuất', error);
            }
        }
    };

    const gotoLogin = async () => {
        window.location.href = ('/loginadmin');
    };
        return (
            <AppBar position="fixed" sx={{ backgroundColor: theme => theme.palette.background.default }} open={open}>
                <Toolbar>
                    <IconButton
                        
                        aria-label="open drawer"
                        onClick={handleDrawerOpen}
                        edge="start"
                        sx={{ marginRight: 5, ...(open && { display: 'none' }) }}>
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div">
                        <Link to="/admin" style={{ textDecoration: "none", cursor: "pointer" }}>
                            <Button><Typography>LTC&PAT</Typography></Button>
                        </Link>
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <Box sx={{ display: { md: 'flex' } }}>
                        <Stack direction="row" spacing={2}>
                            <IconButton onClick={handleDarkModeToggle}>
                                {dark ? <Brightness7 /> : <Brightness4 />}
                            </IconButton>
                            {isLoggedIn ? (
                                <>
                                    <StyledBadge
                                        overlap="circular"
                                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                                        variant="dot"
                                    >
                                        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
                                    </StyledBadge>
                                    <IconButton onClick={handleLogout}>
                                        <LogoutIcon />
                                    </IconButton>
                                </>
                            ) : (
                                <IconButton size="large" edge="end" aria-label="account of current user" color="inherit" onClick={gotoLogin}>
                                    <AccountCircle />
                                </IconButton>
                            )}
                        </Stack>
                    </Box>
                </Toolbar>
            </AppBar>
        );
    };
    
    export default AppBarComponent;