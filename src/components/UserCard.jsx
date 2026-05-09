import React, { useState } from 'react';

const UserCard = ({ user }) => {
  const [following, setFollowing] = useState(false);

  return (
    <div className="suggestion-item">
      <div className="suggestion-info">
        <div className="suggestion-avatar">{user.username[0].toUpperCase()}</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px' }}>{user.username}</div>
          <div style={{ fontSize: '12px', color: '#8e8e8e' }}>Suggested for you</div>
        </div>
      </div>
      <button
        className="follow-btn"
        onClick={() => setFollowing(prev => !prev)}
      >
        {following ? 'Following' : 'Follow'}
      </button>
    </div>
  );
};

export default UserCard;
