import React from 'react'
import {
    Navigate,
    NavLink,
    Route,
    Routes,
    useLocation,
    useNavigate,
  } from "react-router-dom";
import Connections from '../components/Connections/Connections';
import Dashboard from '../components/Dashboard';
import Groups from '../components/Groups';
import LoginForm from '../components/LoginForm/LoginForm';
import Massmail from '../components/Mail';
import ManagerPlayers from '../components/ManagerPlayers/ManagerPlayers';
import Players from '../components/Players/Players';


interface AppRoutesType {
    managers: any[]
}

const AppRoutes: React.FC<AppRoutesType> = ( {managers}) =>  (
        <Routes >
        <Route path="/" element={<Navigate to="/app" />} />
        <Route
          path="/app/dashboard/:id"
          element={<Dashboard users={managers} />}
        />
                    <Route
          path="/app/dashboard"
          element={<Dashboard users={managers} />}
        />
        <Route
          path="/app/login"
          element={<LoginForm />}
        />
        <Route
          path="/app/players"
          element={<Players users={managers} />}
        />
        <Route path="/app/players-manager" element={<ManagerPlayers />} />
        <Route path="/app/groups" element={<Groups />} />
        <Route path="/app/statistics" element={<Massmail />} />
        <Route path="/app/connections" element={<Connections />} />
        </Routes>
    )


    export default AppRoutes;
  


