// src/pages/About.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { destinations, junglesItems } from '../data';

const About = () => {
  const { id } = useParams();

  // Bước 1: Tìm kiếm trong mảng destinations trước
  let dataFound = destinations.find(item => item.id === id);
  let isJungle = false;

  // Bước 2: Nếu không thấy, tiếp tục tìm kiếm trong mảng junglesItems
  if (!dataFound) {
    dataFound = junglesItems.find(item => item.id === id);
    if (dataFound) {
      isJungle = true; // Bật cờ đánh dấu đây là dữ liệu thuộc chủ đề Rừng
    }
  }

  // Nếu duyệt qua cả 2 mảng vẫn không thấy dữ liệu trùng khớp id
  if (!dataFound) {
    return (
      <h2 style={{ textAlign: 'center', padding: '100px', color: '#2d6a4f' }}>
        Không tìm thấy thông tin bạn yêu cầu! 😢
      </h2>
    );
  }

  return (
    <div style={{ padding: '32px 24px', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      {/* Nút quay lại động dựa vào biến cờ isJungle */}
      <Link 
        to={isJungle ? "/he-sinh-thai" : "/"} 
        style={{ color: '#40916c', textDecoration: 'none', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
      >
        ← Quay lại
      </Link>
      
      <h1 style={{ color: '#1b4332', marginTop: '20px', marginBottom: '8px', fontSize: '32px' }}>
        {dataFound.title}
      </h1>
      
      <span style={{ background: '#2d6a4f', color: '#fff', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
        {dataFound.category}
      </span>
      
      <img 
        src={dataFound.image} 
        alt={dataFound.title} 
        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '16px', margin: '24px 0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} 
      />
      
      <p style={{ lineHeight: '1.8', color: '#333', fontSize: '16px' }}>
        {dataFound.description}
      </p>
      
      <div style={{ marginTop: '32px', background: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #d8f3dc' }}>
        <h4 style={{ marginTop: '0', color: '#2d6a4f', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          🎯 Đặc điểm / Bí quyết nổi bật:
        </h4>
        <ul style={{ paddingLeft: '20px', margin: '12px 0 0' }}>
          {dataFound.highlights.map((h, i) => (
            <li key={i} style={{ color: '#4a4a4a', marginBottom: '8px', fontSize: '15px', lineHeight: '1.5' }}>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default About;