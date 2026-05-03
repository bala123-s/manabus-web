import { configureStore } from "@reduxjs/toolkit";
import bookingReducer from "./bookingSlice";
import cityReducer from "./citySlice"

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    city: cityReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;