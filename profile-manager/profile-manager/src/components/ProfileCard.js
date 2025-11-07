import React, { useState } from 'react';
import './ProfileCard.css';
import defaultAvatar from '../assets/default-avatar.png';

function ProfileCard({ name, bio, avatarUrl, onHighlight }) {
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleHighlightClick = () => {
    const newHighlightState = !isHighlighted;
    setIsHighlighted(newHighlightState);
    if (onHighlight) {
      onHighlight(newHighlightState);
    }
  };

  const cardStyle = {
    boxShadow: isHighlighted 
      ? '4px 4px 15px rgba(0, 0, 255, 0.3)' 
      : isHovered 
      ? '4px 4px 12px rgba(0, 0, 0, 0.2)'
      : '2px 2px 5px rgba(0, 0, 0, 0.1)',
    border: isHighlighted ? '2px solid #4a90e2' : '1px solid #ddd',
    transform: isHovered ? 'translateY(-2px)' : 'translateY(0)'
  };

  const buttonStyle = {
    backgroundColor: isHighlighted ? '#4a90e2' : '#6c757d',
    color: 'white'
  };

  return (
    <div 
      className="profile-card"
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={avatarUrl || defaultAvatar} 
        alt={`${name}'s profile`}
        className="profile-image"
        onError={(e) => {
          if (avatarUrl) {
            e.target.src = defaultAvatar;
          }
        }}
      />
      <div className="profile-content">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-bio">{bio}</p>
        <button 
          className="highlight-button"
          style={buttonStyle}
          onClick={handleHighlightClick}
        >
          {isHighlighted ? 'Remove Highlight' : 'Highlight'}
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;