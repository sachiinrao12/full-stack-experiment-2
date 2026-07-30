import { useDispatch } from "react-redux";
import { deletePost } from "../features/posts/postsSlice";

function PostCard({ post, setEditingPost }) {
  const dispatch = useDispatch();

  const getStatusClass = () => {
    switch (post.status) {
      case "Scheduled":
        return "status scheduled";
      case "Posted":
        return "status posted";
      case "Draft":
        return "status draft";
      default:
        return "status";
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
<h3 className="post-title">{post.title}</h3>

        <span className="platform-badge">
          {post.platform}
        </span>
      </div>

      <p className="post-content">
        {post.content}
      </p>

      <div className="post-info">
        <p>
          <strong>📅 Date:</strong> {post.scheduledDate}
        </p>

        <p>
          <strong>🕒 Time:</strong> {post.scheduledTime}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span className={getStatusClass()}>
            {post.status}
          </span>
        </p>
      </div>

      <div className="post-actions">
        <button
          className="edit-btn"
          onClick={() => setEditingPost(post)}
        >
          ✏ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => dispatch(deletePost(post.id))}
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default PostCard;
