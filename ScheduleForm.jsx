import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addPost,
  updatePost,
} from "../features/posts/postsSlice";

function ScheduleForm({
  editingPost,
  setEditingPost,
}) {
  const dispatch = useDispatch();

  const platform = useSelector(
    (state) => state.platform
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedPlatform, setSelectedPlatform] =
    useState("Instagram");

  const [scheduledDate, setScheduledDate] =
    useState("");

  const [scheduledTime, setScheduledTime] =
    useState("");

  const [status, setStatus] =
    useState("Scheduled");

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
      setSelectedPlatform(editingPost.platform);
      setScheduledDate(
        editingPost.scheduledDate
      );
      setScheduledTime(
        editingPost.scheduledTime
      );
      setStatus(editingPost.status);
    }
  }, [editingPost]);

  const handleSubmit = () => {
    if (
      title.trim() === "" ||
      content.trim() === "" ||
      scheduledDate === "" ||
      scheduledTime === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    const postData = {
      title,
      content,
      platform: selectedPlatform,
      scheduledDate,
      scheduledTime,
      status,
    };

    if (editingPost) {
      dispatch(
        updatePost({
          id: editingPost.id,
          ...postData,
        })
      );

      setEditingPost(null);
    } else {
      dispatch(
        addPost({
          id: Date.now(),
          ...postData,
        })
      );
    }

    setTitle("");
    setContent("");
    setSelectedPlatform("Instagram");
    setScheduledDate("");
    setScheduledTime("");
    setStatus("Scheduled");
  };

  return (
  <div className="schedule-form">
    <h2>
      {editingPost
        ? "✏️ Edit Scheduled Post"
        : "📅 Schedule New Post"}
    </h2>

    {/* Title */}
    <div className="form-group">
      <label>Post Title</label>
      <input
        type="text"
        placeholder="Enter post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
    </div>

    {/* Content */}
    <div className="form-group">
      <label>Post Content</label>
      <textarea
        rows="5"
        placeholder="Write your social media post..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </div>

    {/* Platform */}
    <div className="form-group">
      <label>Platform</label>

      <select
        className="platform-select"
        value={selectedPlatform}
        onChange={(e) =>
          setSelectedPlatform(e.target.value)
        }
      >
        {platform.platforms.map((item) => (
          <option
            key={item}
            value={item}
          >
            {item}
          </option>
        ))}
      </select>
    </div>

    {/* Date & Time */}
    <div className="date-time-row">
      <div className="form-group">
        <label>Date</label>

        <input
          type="date"
          value={scheduledDate}
          onChange={(e) =>
            setScheduledDate(e.target.value)
          }
        />
      </div>

      <div className="form-group">
        <label>Time</label>

        <input
          type="time"
          value={scheduledTime}
          onChange={(e) =>
            setScheduledTime(e.target.value)
          }
        />
      </div>
    </div>

    {/* Status */}
    <div className="form-group">
      <label>Status</label>

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value)
        }
      >
        <option>Scheduled</option>
        <option>Draft</option>
        <option>Posted</option>
      </select>
    </div>

    <button
      className="schedule-btn"
      onClick={handleSubmit}
    >
      {editingPost
        ? "Update Schedule"
        : "Schedule Post"}
    </button>

    <hr />
  </div>
);
}

export default ScheduleForm;
