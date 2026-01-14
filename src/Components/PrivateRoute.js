import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
    // 1. Kiểm tra Token
    const token = localStorage.getItem('doctorToken');
    const isAuthenticated = !!token; // Biến thành boolean

    // 2. Sử dụng Outlet để render các child routes (DoctorDashboard)
    // Hoặc sử dụng <Navigate> để chuyển hướng về /login
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;