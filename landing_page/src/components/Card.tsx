import React from 'react';

interface CardProps {
  icon?: React.ReactNode;
  image?: string;
  title: string;
  description: string;
  index: number;
  isActive?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ icon, image, title, description, index, isActive, onClick, style }) => {
  return (
    <div 
      className={`feature-card card-intro-${index} ${isActive ? 'active' : ''}`}
      onClick={onClick}
      style={{ ...style, cursor: 'pointer' }}
    >
      <div className="card-image-section">
        {image ? (
          <img src={image} alt={title} className="feature-image" />
        ) : icon ? (
          <div className="card-icon" style={{ margin: 0, padding: '2rem' }}>{icon}</div>
        ) : (
          <div className="image-placeholder">
            <span>Image Container</span>
          </div>
        )}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Card;
