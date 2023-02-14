import React from "react";
import { Route, Routes } from "react-router-dom";
import Connections from "../views/Connections/Connections";
import Groups from "../components/Groups";
import LoginForm from "../views/LoginForm/LoginForm";
import Players from "../views/Players/Players";
import ProtectedRoutes from "./ProtectedRoutes";
import MessageSender from "../views/MessageSender/MessageSender";
import SessionClose from "../views/SessionClose/SessionClose";
import ManagementUsers from "../views/ManagementUsers/ManagementUsers";
import Dashboard from "../views/Dashboard/Dashboard";
import HostedPlayers from "../views/HostedPlayers/HostedPlayers";
import MainPage from "../views/MainPage/MainPage";
import { Context } from "../helpers/Context";

const AppRoutes: React.FC = () => {
  const { context } = React.useContext(Context);
  console.log("context >>", context);

  return context.landing ? (
    <Routes>
      <Route path="/" element={<MainPage />} />
    </Routes>
  ) : (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route element={<ProtectedRoutes />}>
        <Route path="/app" element={<Dashboard />} />
        <Route path="/app/dashboard/:id" element={<Dashboard />} />
        <Route path="/app/dashboard" element={<Dashboard />} />
        <Route path="/app/players" element={<Players />} />
        <Route path="/app/players-manager" element={<HostedPlayers />} />
        <Route path="/app/groups" element={<Groups />} />
        <Route path="/app/message-sender" element={<MessageSender />} />
        <Route path="/app/message-sender/:id" element={<MessageSender />} />
        <Route path="/app/connections" element={<Connections />} />
        <Route path="/app/connections/:id" element={<Connections />} />
        <Route path="/app/session-closed" element={<SessionClose />} />
        <Route path="/app/management" element={<ManagementUsers />} />
      </Route>
    </Routes>
  );
  // <Routes>
  //   {context.landing && <Route path="/" element={<MainPage />} />}
  //   {/* <Route path="/" element={<MainPage />} /> */}
  //   {/* <Route path="/login-form" element={<LoginForm />} /> */}
  //   {!context.landing && (
  //     <Routes>
  //       <Route path="/" element={<LoginForm />} />
  //       <Route element={<ProtectedRoutes />}>
  //         <Route path="/app" element={<Dashboard />} />
  //         <Route path="/app/dashboard/:id" element={<Dashboard />} />
  //         <Route path="/app/dashboard" element={<Dashboard />} />
  //         <Route path="/app/players" element={<Players />} />
  //         <Route path="/app/players-manager" element={<HostedPlayers />} />
  //         <Route path="/app/groups" element={<Groups />} />
  //         <Route path="/app/message-sender" element={<MessageSender />} />
  //         <Route path="/app/message-sender/:id" element={<MessageSender />} />
  //         <Route path="/app/connections" element={<Connections />} />
  //         <Route path="/app/connections/:id" element={<Connections />} />
  //         <Route path="/app/session-closed" element={<SessionClose />} />
  //         <Route path="/app/management" element={<ManagementUsers />} />
  //       </Route>
  //     </Routes>
  //   )}
  // </Routes>
};
export default AppRoutes;
