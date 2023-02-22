/* eslint-disable no-extra-boolean-cast */
import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Connections from "../views/Connections/Connections";
import Groups from "../components/Groups";
import LoginForm from "../views/LoginForm/LoginForm";
import Players from "../views/Players/Players";
import ProtectedRoutes from "./ProtectedRoutes";
import UserStories from "../views/UserStories/UserStories";
import SessionClose from "../views/SessionClose/SessionClose";
import ManagementUsers from "../views/ManagementUsers/ManagementUsers";
import Dashboard from "../views/Dashboard/Dashboard";
import HostedPlayers from "../views/HostedPlayers/HostedPlayers";
import { Context } from "../helpers/Context";

const AppRoutes: React.FC = () => {
  const { context } = React.useContext(Context);

  return (
    <Routes>
      {/* <Route path="/"  element={!!localStorage.getItem("jwt")? <Navigate to="/app" /> :   <LoginForm />}  /> */}
      <Route path="/app" element={<LoginForm />} >
      <Route path="/app/login" element={<LoginForm />} />
      <Route path="/app/sandbox" element={<LoginForm />} />
      </Route>
      <Route element={<ProtectedRoutes />}>
        <Route path="/app" element={<Dashboard />} />
        <Route path="/app/dashboard/:id" element={<Dashboard />} />
        <Route path="/app/dashboard" element={<Dashboard />} />
        <Route path="/app/players" element={<Players />} />
        <Route path="/app/players-manager" element={<HostedPlayers />} />
        <Route path="/app/groups" element={<Groups />} />
        <Route path="/app/message-sender" element={<UserStories />} />
        <Route path="/app/message-sender/:id" element={<UserStories />} />
        <Route path="/app/connections" element={<Connections />} />
        <Route path="/app/connections/:id" element={<Connections />} />
        <Route path="/app/session-closed" element={<SessionClose />} />
        <Route path="/app/management" element={<ManagementUsers />} />
      </Route>
    </Routes>
  );
};
export default AppRoutes;
