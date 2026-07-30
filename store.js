import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../features/posts/postsSlice";
import platformReducer from "../features/platforms/platformsSlice";

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    platform: platformReducer,
  },
});
