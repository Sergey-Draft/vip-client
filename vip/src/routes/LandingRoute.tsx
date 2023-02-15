import React from "react";
import { Route, Routes } from "react-router-dom";
import MainPage from "../views/MainPage/MainPage";

const LandingRoute = () => (
  <Routes>
    <Route path="/" element={<MainPage />} />
  </Routes>
);

export default LandingRoute;
