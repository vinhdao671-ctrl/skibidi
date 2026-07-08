// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ background: '#2d6a4f', padding: '16px 24px', display: 'flex', gap: '20px', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
      {/* Logo ứng dụng */}
      <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '20px', marginRight: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>🌳</span> Nam Cát Tiên
      </Link>
      
      {/* Các liên kết điều hướng */}
      <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>
        Trang chủ
      </Link>
      <Link to="/he-sinh-thai" style={{ color: '#fff', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>
        Hệ sinh thái rừng
      </Link>
      <Link to="/bando" style={{ color: '#fff', textDecoration: 'none', fontSize: '15px', fontWeight: '500' }}>
        Bản đồ rừng
      </Link>
    </nav>
  );
};

export default Navbar;