// src/components/JungleCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const JungleCard = ({ jungle }) => {
  return (
    <div 
      style={{ 
        border: '1px solid #d8f3dc', 
        padding: '16px', 
        borderRadius: '16px', 
        background: '#fff', 
        boxShadow: '0 4px 6px rgba(45,106,79,0.08)',
        transition: 'transform 0.2s'
      }}
    >
      {/* Ảnh đại diện rừng */}
      <img 
        src={jungle.image} 
        alt={jungle.title} 
        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px' }} 
      />
      
      {/* Category tag */}
      <span style={{ display: 'inline-block', background: '#d8f3dc', color: '#1b4332', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', marginTop: '12px' }}>
        {jungle.category}
      </span>
      
      {/* Tiêu đề */}
      <h3 style={{ color: '#2d6a4f', marginTop: '8px', fontSize: '18px', marginBottom: '8px' }}>
        {jungle.title}
      </h3>
      
      {/* Mô tả ngắn */}
      <p style={{ color: '#40916c', fontSize: '14px', lineHeight: '1.6', marginBottom: '16px', height: '70px', overflow: 'hidden' }}>
        {jungle.description}
      </p>
      
      {/* Hiển thị nhanh các điểm nổi bật (Highlights) */}
      <div style={{ marginBottom: '16px', borderTop: '1px dashed #d8f3dc', paddingTop: '10px' }}>
        <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#1b4332', display: 'block', marginBottom: '4px' }}>
          ⭐ Đặc điểm chính:
        </span>
        <ul style={{ margin: 0, paddingLeft: '16px', color: '#2d6a4f', fontSize: '13px' }}>
          {jungle.highlights.map((hl, index) => (
            <li key={index} style={{ marginBottom: '2px' }}>{hl}</li>
          ))}
        </ul>
      </div>

      {/* Link điều hướng chi tiết */}
      <Link 
        to={`/tour/${jungle.id}`} 
        style={{ color: '#1b4332', fontWeight: 'bold', textDecoration: 'none', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
      >
        Khám phá hệ sinh thái →
      </Link>
    </div>
  );
};

export default JungleCard;