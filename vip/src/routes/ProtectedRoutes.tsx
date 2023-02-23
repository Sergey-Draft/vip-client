import React from "react";
import { Outlet, useNavigate } from "react-router-dom";



const EscapeApp = () => {
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.location.replace("https://acrm.vip");
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  return <h2> You are not registred! Will redirect in 3 seconds...</h2>;
}


const useAuth = () => {
  // const user = { loggedIn: true };
  const user = { loggedIn: !!localStorage.getItem("jwt") };
  return user && user.loggedIn;
};

const ProtectedRoutes = () => {
  const isAuth = useAuth();
  const navigate = useNavigate();
  console.log("Do you authorized?", !!localStorage.getItem("jwt"));
  return isAuth ? <Outlet /> : <EscapeApp />
};

export default ProtectedRoutes;
