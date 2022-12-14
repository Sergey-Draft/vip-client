import React from 'react'
import {
    Route,
    Routes,
  } from "react-router-dom";
import Connections from '../views/Connections/Connections';
import Dashboard from '../views/Dashboard/Dashboard';
import Groups from '../components/Groups';
import LoginForm from '../views/LoginForm/LoginForm';
import Massmail from '../components/Mail';
import ManagerPlayers from '../views/ManagerPlayers/ManagerPlayers';
import Players from '../views/Players/Players';
import ProtectedRoutes from './ProtectedRoutes';



const AppRoutes: React.FC = () =>  (
        <Routes >
        <Route path="/" element={<LoginForm />} />
        <Route element={<ProtectedRoutes />}>
        <Route
          path="/app"
          element={<Dashboard />}
        />
        <Route
          path="/app/dashboard/:id"
          element={<Dashboard />}
        />
                    <Route
          path="/app/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/app/players"
          element={<Players />}
        />
        <Route path="/app/players-manager" element={<ManagerPlayers />} />
        <Route path="/app/groups" element={<Groups />} />
        <Route path="/app/statistics" element={<Massmail />} />
        <Route path="/app/connections" element={<Connections />} />
        </Route>
        </Routes>
    )


    export default AppRoutes;
  


