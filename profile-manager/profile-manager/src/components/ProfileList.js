import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import './ProfileList.css';

function ProfileList() {
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: 'Uthman Opeyemi',
      bio: 'Frontend Developer and a student',
      avatarUrl: '',
      isHighlighted: false
    },
    {
      id: 2,
      name: 'Adesola',
      bio: 'Full-stack developer and open source contributor',
      avatarUrl: '',
      isHighlighted: false
    },
    {
      id: 3,
      name: 'Professor Joao',
      bio: 'UI/UX Designer creating beautiful user experiences',
      avatarUrl: '',
      isHighlighted: true
    }
  ]);

  const [newProfile, setNewProfile] = useState({
    name: '',
    bio: '',
    avatarUrl: ''
  });

  const handleHighlight = (profileId, highlighted) => {
    setProfiles(profiles.map(profile => 
      profile.id === profileId 
        ? { ...profile, isHighlighted: highlighted }
        : profile
    ));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddProfile = (e) => {
    e.preventDefault();
    if (!newProfile.name.trim()) return;

    const profile = {
      id: Date.now(),
      name: newProfile.name,
      bio: newProfile.bio,
      avatarUrl: newProfile.avatarUrl,
      isHighlighted: false
    };

    setProfiles(prev => [...prev, profile]);
    setNewProfile({ name: '', bio: '', avatarUrl: '' });
  };

  const handleRemoveProfile = (profileId) => {
    setProfiles(profiles.filter(profile => profile.id !== profileId));
  };

  return (
    <div className="profile-list">
      <h1>Profile List</h1>
      
      <form onSubmit={handleAddProfile} className="add-profile-form">
        <h3>Add New Profile</h3>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newProfile.name}
          onChange={handleInputChange}
          required
        />
        <input
          type="text"
          name="bio"
          placeholder="Bio"
          value={newProfile.bio}
          onChange={handleInputChange}
        />
        <input
          type="url"
          name="avatarUrl"
          placeholder="Avatar URL (optional)"
          value={newProfile.avatarUrl}
          onChange={handleInputChange}
        />
        <button type="submit">Add Profile</button>
      </form>

      <div className="profiles-grid">
        {profiles.map(profile => (
          <div key={profile.id} className="profile-wrapper">
            <ProfileCard
              name={profile.name}
              bio={profile.bio}
              avatarUrl={profile.avatarUrl}
              onHighlight={(highlighted) => handleHighlight(profile.id, highlighted)}
            />
            <button 
              className="remove-button"
              onClick={() => handleRemoveProfile(profile.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="summary">
        <p>Total Profiles: {profiles.length}</p>
        <p>Highlighted: {profiles.filter(p => p.isHighlighted).length}</p>
      </div>
    </div>
  );
}

export default ProfileList;