import React from "react";
import Statistics from "./Statistics";

interface DashboardTypes {
  users: object[]
}

const DaashBoard: React.FC<DashboardTypes> = ({users}) => (
  <div>
    <h3>Hello, Ant design</h3>
    {/* <Statistics users = {users} /> */}
  </div>
);

export default DaashBoard;
