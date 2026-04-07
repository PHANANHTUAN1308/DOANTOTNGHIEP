import React from 'react';
import Login from '../page/login/login';
import { Route, Routes } from 'react-router-dom';


const ProtectedRoute = ({ children }) => {
  const authToken = localStorage.getItem('authToken');

  if (!authToken) {
    return (<Routes><Route
        path="/*"
        element={<Login/>}
      /></Routes>); 
  }

  return children;
};

export default ProtectedRoute;
