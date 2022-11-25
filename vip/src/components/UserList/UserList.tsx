/* eslint-disable @typescript-eslint/no-shadow */
import React from "react";

import { useTypedSelector } from "../../hooks/useTypedSelector";

const UserList: React.FC = () => {
  const { users, error, loading } = useTypedSelector(
    (state) => state.userReducer
  );
  console.log("state", users);
  return <div>User list</div>;
};

export default UserList;
