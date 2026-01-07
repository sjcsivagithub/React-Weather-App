import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WeatherCard from "./components/WeatherCard";
import { Container } from "@mui/material";

function App() {
  return (
    <>
      <Header />
      <Container>
        <WeatherCard />
      </Container>
      <Footer />
    </>
  );
}

export default App;
