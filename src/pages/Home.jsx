import React, { useState } from 'react';
import PostCard from '../components/PostCard';
import UserCard from '../components/UserCard';

const INITIAL_POSTS = [
  { id: 1, username: 'alice', caption: 'Beautiful sunset today! 🌅', likes: 42, comments: [], likedByMe: false },
  { id: 2, username: 'bob', caption: 'Just finished my morning run 🏃', likes: 18, comments: [], likedByMe: false },
  { id: 3, username: 'carol', caption: 'Homemade pasta night 🍝', likes: 67, comments: [], likedByMe: true },
];

const SUGGESTED_USERS = [
  { id: 10, username: 'david' },
  { id: 11, username: 'emma' },
  { id: 12, username: 'frank' },
];

const Home = ({ user }) => {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [caption, setCaption] = useState('');

  const handlePost = () => {
    if (!caption.trim()) return;
    const newPost = {
      id: Date.now(),
      username: user.username,
      caption,
      likes: 0,
      comments: [],
      likedByMe: false,
    };
    setPosts(prev => [newPost, ...prev]);
    setCaption('');
  };

  const handleDelete = (id) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="home-layout">
      <div>
        {/* New Post */}
        <div className="card new-post-box">
          <textarea
            rows={3}
            placeholder={`What's on your mind, ${user.username}?`}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />
          <div className="new-post-actions">
            <button className="btn btn-primary" onClick={handlePost}>Share</button>
          </div>
        </div>

        {/* Feed */}
        {posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={user}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Suggestions Sidebar */}
      <div>
        <div className="card suggestions-box">
          <div className="suggestions-title">Suggestions For You</div>
          {SUGGESTED_USERS.map(u => (
            <UserCard key={u.id} user={u} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
