import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface City {
  _id: string;
  city: string;
  country: string;
}

interface CityState {
  cities: City[];
  loading: boolean;
}

const initialState: CityState = {
  cities: [],
  loading: false,
};

// 👉 API call
export const fetchCities = createAsyncThunk("city/fetchCities", async () => {
  const res = await axios.get("http://localhost:5000/api/city/getCities");
  return res.data;
});

const citySlice = createSlice({
  name: "city",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCities.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.cities = action.payload;
        state.loading = false;
      })
      .addCase(fetchCities.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default citySlice.reducer;