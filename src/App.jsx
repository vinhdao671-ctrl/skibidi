// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import MapPage from './pages/Map';
import Jungle from './pages/Jungle'; // Import thêm trang danh sách các loại rừng

const App = () => {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f2f7f4' }}>
        <Navbar />
        <main style={{ flexGrow: 1 }}>
          <Routes>
            {/* Các tuyến đường chính của ứng dụng */}
            <Route path="/" element={<Home />} />
            <Route path="/tour/:id" element={<About />} />
            <Route path="/he-sinh-thai" element={<Jungle />} /> {/* Trang danh sách hệ sinh thái rừng */}
            <Route path="/rung/:id" element={<About />} /> {/* Trang chi tiết rừng dùng chung giao diện với About */}
            <Route path="/bando" element={<MapPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;