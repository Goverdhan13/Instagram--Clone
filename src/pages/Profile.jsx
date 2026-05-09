import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const Profile = ({ currentUser }) => {
  const { username } = useParams();
  const isOwn = currentUser.username === username;
  const [following, setFollowing] = useState(false);

  const mockStats = { posts: 3, followers: 128, following: 74 };

  return (
    <div>
      <div className="profile-header">
        <div className="profile-avatar">{username[0].toUpperCase()}</div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <h2 style={{ fontSize: 20, fontWeight: 300 }}>{username}</h2>
            {!isOwn && (
              <button
                className={`btn ${following ? 'btn-outline' : 'btn-primary'}`}
                onClick={() => setFollowing(prev => !prev)}
              >
                {following ? 'Following' : 'Follow'}
              </button>
            )}
            {isOwn && <button className="btn btn-outline">Edit Profile</button>}
          </div>
          <div className="profile-stats">
            <div className="profile-stat"><strong>{mockStats.posts}</strong> posts</div>
            <div className="profile-stat">
              <strong>{mockStats.followers + (following && !isOwn ? 1 : 0)}</strong> followers
            </div>
            <div className="profile-stat"><strong>{mockStats.following}</strong> following</div>
          </div>
          <div style={{ marginTop: 8, fontSize: 14 }}>
            <strong>{username}</strong>
            <br />
            <span style={{ color: '#8e8e8e' }}>📍 Chennai, India</span>
          </div>
        </div>
      </div>

      <hr style={{ borderColor: '#dbdbdb', marginBottom: 20 }} />

      <div className="profile-grid">
        {[...Array(mockStats.posts)].map((_, i) => (
          <div key={i} className="profile-grid-item">📷</div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
