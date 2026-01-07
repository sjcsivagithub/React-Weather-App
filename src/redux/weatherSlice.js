import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Replace with your own API key
const API_KEY = "6fee8d89a3ab4b20904104046251510"; 

export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (cityName) => {
    const res = await axios.get(
      //`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
    `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}`
    );
    return res.data;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.loading = false;
        state.error = "City not found or API error!";
      });
  },
});

export default weatherSlice.reducer;
