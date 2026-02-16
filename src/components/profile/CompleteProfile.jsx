import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../../store/auth-context';
import './CompleteProfile.css';

function CompleteProfile() {
  const [fullName, setFullName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [error, setError] = useState('');
  const authCtx = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Full name is required');
      return;
    }

    const profilePhoto = photoUrl.trim() || 
      `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=4B4BFF&color=fff`;

    const result = await authCtx.updateUserProfile({
      fullName: fullName.trim(),
      profilePhotoUrl: profilePhoto
    });

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message || 'Failed to update profile');
    }
  };

  return (
    <div className="complete-profile">
      <div className="form-container">
        <h1>Complete Your Profile</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Profile Photo URL (optional)</label>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://example.com/photo.jpg"
            />
            <small>Leave blank for auto-generated avatar</small>
          </div>
          
          <button type="submit" className="submit-btn">
            Complete Profile →
          </button>
        </form>
      </div>
    </div>
  );
}

export default CompleteProfile;