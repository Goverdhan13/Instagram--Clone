import React, { useState } from 'react';

const PostCard = ({ post, currentUser, onDelete }) => {
  const [liked, setLiked] = useState(post.likedByMe || false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(post.comments || []);

  const handleLike = () => {
    setLiked(prev => !prev);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const newComment = { user: currentUser.username, text: comment };
    setComments(prev => [...prev, newComment]);
    setComment('');
  };

  return (
    <div className="card">
      <div className="post-header">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="post-avatar">{post.username[0].toUpperCase()}</div>
          <span className="post-username">{post.username}</span>
        </div>
        {post.username === currentUser.username && (
          <button
            className="btn btn-danger"
            style={{ fontSize: '12px', padding: '4px 10px' }}
            onClick={() => onDelete(post.id)}
          >
            Delete
          </button>
        )}
      </div>

      <div className="post-image">📷</div>

      <div className="post-actions">
        <span onClick={handleLike} title="Like">
          {liked ? '❤️' : '🤍'}
        </span>
        <span title="Comment">💬</span>
      </div>

      <div className="post-likes">{likeCount} likes</div>

      <div className="post-caption">
        <strong>{post.username}</strong> {post.caption}
      </div>

      {comments.map((c, i) => (
        <div key={i} className="post-caption">
          <strong>{c.user}</strong> {c.text}
        </div>
      ))}

      <form onSubmit={handleComment} style={{ display: 'flex', padding: '10px 16px', gap: '8px' }}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{
            flex: 1, border: 'none', outline: 'none',
            fontSize: '14px', background: 'transparent'
          }}
        />
        <button type="submit" className="follow-btn">Post</button>
      </form>
    </div>
  );
};

export default PostCard;
