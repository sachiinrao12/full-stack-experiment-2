import { useSelector } from "react-redux";
import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import ScheduleForm from "./components/ScheduleForm";
import PostCard from "./components/PostCard";


function App() {
  const posts = useSelector((state) => state.posts.posts);

  const [editingPost, setEditingPost] = useState(null);

  return (
  <div className="container">
    <h1>📅 Social Media Post Scheduler</h1>

    <Dashboard posts={posts} />

    <div className="main-content">
      {/* Left Side */}
      <div className="form-section">
        <ScheduleForm
          editingPost={editingPost}
          setEditingPost={setEditingPost}
        />
      </div>

      {/* Right Side */}
      <div className="posts-section">
        <h2>📋 Scheduled Posts</h2>

        {posts.length === 0 ? (
          <div className="empty-posts">
            <p>No scheduled posts found.</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              setEditingPost={setEditingPost}
            />
          ))
        )}
      </div>
    </div>
  </div>
  
);
}

export default App;