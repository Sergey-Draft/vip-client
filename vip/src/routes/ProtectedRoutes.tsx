import React from "react";
import { Outlet } from "react-router-dom";
import EscapeApp from "../helpers/EscapeApp";


const useAuth = () => {
  // const user = { loggedIn: true };
  const user = { loggedIn: !!localStorage.getItem("jwt") };
  return user && user.loggedIn;
};

const ProtectedRoutes = () => {
  const isAuth = useAuth();
  console.log("Do you authorized?", !!localStorage.getItem("jwt"));
  return isAuth ? <Outlet /> : <EscapeApp />
};

export default ProtectedRoutes;
