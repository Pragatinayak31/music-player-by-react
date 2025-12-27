import { configureStore } from "@reduxjs/toolkit";
import musicReducer from "../Features/MusicSlice"
import authReducer from "../Features/AuthSlice"

export const store = configureStore({
  reducer: {
    music : musicReducer,
    auth : authReducer,
  },
});
