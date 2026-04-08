import { useState, useEffect } from 'react';
import axios from 'axios';

const FakePostList = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState('');

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://dummyjson.com/posts');
      setPosts(response.data.posts);
      setFilteredPosts(response.data.posts);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (selectedUserId === '') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(post => post.userId === parseInt(selectedUserId)));
    }
  }, [selectedUserId, posts]);

  if (loading) return <div className="loading">Loading posts...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const userIds = Array.from({length: 10}, (_, i) => (i+1).toString());

  return (
    <div className="post-list">
      <div className="post-header">
        <h2>Fake Posts from DummyJSON API</h2>
        <div className="controls">
          <button onClick={fetchPosts} className="refresh-btn">Refresh</button>
          <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} className="filter-select">
            <option value="">All Users</option>
            {userIds.map(id => <option key={id} value={id}>User ID: {id}</option>)}
          </select>
        </div>
      </div>
      <div className="posts-grid">
        {filteredPosts.map(post => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <small>User ID: {post.userId}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FakePostList;

