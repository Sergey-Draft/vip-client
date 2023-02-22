import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const useAuth = () => {
  // const user = { loggedIn: true };
  const user = { loggedIn: !!localStorage.getItem("jwt") };
  return user && user.loggedIn;
};

const ProtectedRoutes = () => {
  const isAuth = useAuth();
  console.log("Do you authorized?", !!localStorage.getItem("jwt"));
  return isAuth ? <Outlet /> : <Navigate to="https://acrm.vip" />;
};

export default ProtectedRoutes;
