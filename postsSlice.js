import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [
    {
      id: 1,
      title: "Product Launch",
      content: "Our new product launches tomorrow! Stay tuned.",
      platform: "Instagram",
      scheduledDate: "2026-07-30",
      scheduledTime: "10:00",
      status: "Scheduled",
    },
  ],
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    // Schedule a new post
    addPost: (state, action) => {
      state.posts.push(action.payload);
    },

    // Delete a scheduled post
    deletePost: (state, action) => {
      state.posts = state.posts.filter(
        (post) => post.id !== action.payload
      );
    },

    // Edit a scheduled post
    updatePost: (state, action) => {
      const {
        id,
        title,
        content,
        platform,
        scheduledDate,
        scheduledTime,
        status,
      } = action.payload;

      const post = state.posts.find(
        (post) => post.id === id
      );

      if (post) {
        post.title = title;
        post.content = content;
        post.platform = platform;
        post.scheduledDate = scheduledDate;
        post.scheduledTime = scheduledTime;
        post.status = status;
      }
    },

    // Change only the status
    updateStatus: (state, action) => {
      const { id, status } = action.payload;

      const post = state.posts.find(
        (post) => post.id === id
      );

      if (post) {
        post.status = status;
      }
    },
  },
});

export const {
  addPost,
  deletePost,
  updatePost,
  updateStatus,
} = postsSlice.actions;

export default postsSlice.reducer;