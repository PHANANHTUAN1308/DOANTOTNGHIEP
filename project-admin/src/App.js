import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import RouterSite from './route';
import AppBarComponent from './components/Appbar';
import DrawerComponent, { DrawerHeader } from './components/Drawer';
import menuservice from "./service/MenuService";
import Loading from './components/Loadpage'; // 
import LoginComponent from './page/login/login';
import RegisterComponent from './page/login/register';
import getTheme from './components/Theme';

const ProtectedRoute = ({ isLoggedIn, children }) => {
  return isLoggedIn ? children : <Navigate to="/loginadmin" />;
};

function App() {
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [menus, setMenu] = useState([]);
  const [dark, setDark] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('authToken'));

  const handleDarkModeToggle = () => {
    const newDarkMode = !dark;
    setDark(newDarkMode);
    localStorage.setItem('themeMode', newDarkMode ? 'dark' : 'light');
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleItemClick = (index) => {
    setSelectedItem(index);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('themeMode');
    if (savedTheme) {
      setDark(savedTheme === 'dark');
    }

    // Fetch menu data
    (async function () {
      await menuservice.getAll()
        .then(result => {
          setMenu(result.data.data);
        });
    })();
  }, []);


  return (
    <BrowserRouter>
      <ThemeProvider theme={getTheme(dark ? 'dark' : 'light')}>
        <CssBaseline />
        <Box sx={{ display: 'flex' }}>
          <AppBarComponent
            open={open}
            handleDrawerOpen={handleDrawerOpen}
            handleDarkModeToggle={handleDarkModeToggle}
            dark={dark}
          />
          <DrawerComponent
            open={open}
            handleDrawerClose={handleDrawerClose}
            menus={menus}
            handleItemClick={handleItemClick}
            selectedItem={selectedItem}
          />
          <DrawerHeader />
          <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Navigate to={isLoggedIn ? "/admin" : "/loginadmin"} />} />

            {/* Public routes */}
            <Route path="/loginadmin" element={!isLoggedIn ? <LoginComponent /> : <Navigate to="/admin" />} />
            <Route path="/registeradmin" element={!isLoggedIn ? <RegisterComponent /> : <Navigate to="/admin" />} />
              {RouterSite.RouterPrivate.map((router, index) => (
                <Route
                  key={index}
                  path={router.path}
                  element={
                    <ProtectedRoute isLoggedIn={isLoggedIn}>
                      <router.component />
                    </ProtectedRoute>
                  }
                />
              ))}
            </Routes>
          </Suspense>
        </Box>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
