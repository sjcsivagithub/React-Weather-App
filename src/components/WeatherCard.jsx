import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "../redux/weatherSlice";
import {
  Box,
  TextField,
  Button,
  CircularProgress,
  Typography,
  Paper,
} from "@mui/material";

export default function WeatherCard() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.weather);

  const handleSearch = () => {
    if (city.trim()) dispatch(fetchWeather(city));
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 4,
        textAlign: "center",
      }}
    >
      <TextField
        label="Enter city name"
        variant="outlined"
        fullWidth
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <Button
      variant="contained"
      color="primary"
      sx={{ mt: 2 }}
      onClick={handleSearch}
      disabled={!city.trim()}
    >
      Get Climate Info
    </Button>


      {loading && <CircularProgress sx={{ mt: 2 }} />}

      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      {data && (
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6">
            {data.location.name}, {data.location.region}
          </Typography>
          <img
            src={`https:${data.current.condition.icon}`}
            alt={data.current.condition.text}
            width={64}
            height={64}
            style={{ marginTop: "10px" }}
          />
          <Typography variant="body1" sx={{ mt: 1 }}>
            🌡️ Temperature: {data.current.temp_c}°C
          </Typography>
          <Typography variant="body1">
            💧 Humidity: {data.current.humidity}%
          </Typography>
          <Typography variant="body1">
            🌦️ Condition: {data.current.condition.text}
          </Typography>
          <Typography variant="body1">
            💨 Wind: {data.current.wind_kph} kph {data.current.wind_dir}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            ⏰ Last updated: {data.current.last_updated}
          </Typography>
        </Paper>
      )}
    </Box>
  );
}
