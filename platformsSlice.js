import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  platforms: [
    "Instagram",
    "Facebook",
    "Twitter",
    "LinkedIn",
    "YouTube",
  ],
};

const platformSlice = createSlice({
  name: "platform",
  initialState,
  reducers: {},
});

export default platformSlice.reducer;