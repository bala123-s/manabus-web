import { createSlice, type PayloadAction,  } from "@reduxjs/toolkit";

// ✅ Define type
type BookingState = {
  from: string;
  to: string;
  selectedBus: any | null;
  selectedSeats: number[]; // 🔥 important
  passenger: {
    name: string;
    phone: string;
    email: string,
  };
};

// ✅ Typed initial state
const initialState: BookingState = {
  from: "",
  to: "",
  selectedBus: null,
  selectedSeats: [],
  passenger: {
    name: "",
    phone: "",
    email: "",
  },
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setRoute: (
      state,
      action: PayloadAction<{ from: string; to: string }>
    ) => {
      state.from = action.payload.from;
      state.to = action.payload.to;
    },

    setBus: (state, action: PayloadAction<any>) => {
      state.selectedBus = action.payload;
    },

    setSeats: (state, action: PayloadAction<number[]>) => {
      state.selectedSeats = action.payload;
    },

    setPassenger: (
      state,
      action: PayloadAction<{ name: string; phone: string, email: string }>
    ) => {
      state.passenger = action.payload;
    },
  },
});

export const { setRoute, setBus, setSeats, setPassenger } =
  bookingSlice.actions;

export default bookingSlice.reducer;